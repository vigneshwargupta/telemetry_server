import {
    Body, Post, Res,
    JsonController, Authorized
  } from "routing-controllers";
  import { Response } from "express";
  import { GeoLocationService } from "./geolocation.service";
  import { ApiResponse, HTTP_STATUS_CODE } from "../../handlers/api.response.handler";
  import { LocationItem, NearBySearchItem } from "parking.domain";

  @JsonController("/geolocation/")
  @Authorized()
  export class GeolocationController {
  
    constructor(private geoLocationService: GeoLocationService) { }
      
    /**
     * POST request to get parking slots
     */
    @Post("getlocation")
    public async getLocation(@Res() response: Response, @Body({ required: true }) userLocation: LocationItem): Promise<Response> {

       const data = await this.geoLocationService.getGeolocation(userLocation);

      return new ApiResponse(response)
        .withData(data)
        .withStatusCode(HTTP_STATUS_CODE.OK)
        .build();
    }


    @Post("getnearbygeolocation")
    public async getNearByGeoLocation(@Res() response: Response, @Body({ required: true }) nearBySearchItem: NearBySearchItem): Promise<Response> {

       const data = await this.geoLocationService.getNearByGeoLocation(nearBySearchItem);

      return new ApiResponse(response)
        .withData(data)
        .withStatusCode(HTTP_STATUS_CODE.OK)
        .build();
    }

  }
  
