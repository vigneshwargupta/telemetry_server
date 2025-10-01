import {
    Body, Post, Res,
    JsonController, Authorized
  } from "routing-controllers";
  import { Response, Request } from "express";
  import { ApiResponse, HTTP_STATUS_CODE } from "../../handlers/api.response.handler";
  import { CongestionRoadService } from "./congestionroad.service";
  import { CongestionRoadItem } from "parking.domain";
  import { LocationItem } from "parking.domain";
  
  @JsonController("/congestionroad/")
  @Authorized()
  export class CongestionRoadController {
  
    constructor(private _congestionRoadService: CongestionRoadService) { }
  
    /**
     * POST request to create a new user in database
     */
    @Post("create")
    public async createCongestionRoad(@Res() response: Response, @Body({ required: true })congestionRoadItem: CongestionRoadItem): Promise<Response> {
     
      const result = await this._congestionRoadService.createCongestion(congestionRoadItem);
      return new ApiResponse(response)
        .withData(result)
        .withStatusCode(HTTP_STATUS_CODE.CREATED)
        .build();
    }

    /**
    *
    */
   @Post("/getCongestionRoad")
   public async GetCongestionRoadByLocation(@Res() response: Response, @Body({ required: true }) locationItem: LocationItem): Promise<Response> {
 
     const result = await this._congestionRoadService.getCongestionRoadByLocation(locationItem.city, locationItem.state);
     return new ApiResponse(response)
       .withData(result)
       .withStatusCode(HTTP_STATUS_CODE.OK)
       .build();
   }
  }
  
