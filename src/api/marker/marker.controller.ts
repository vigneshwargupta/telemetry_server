import {
  Body, Get, Post, Res, Req,
  JsonController,
  BadRequestError, Authorized
} from "routing-controllers";
import { Response, Request } from "express";
import { MarkerService } from "./marker.service";
import { Validator } from "class-validator";
import { ApiResponse, HTTP_STATUS_CODE } from "../../handlers/api.response.handler";
import { LocationItem, MarkerItem } from "parking.domain";
import { ServerResponseStatus } from "../../response/server.response.status";
import { IMarker } from "interfaces";

@JsonController("/marker")
@Authorized()
export class MarkerController {

  constructor(private markerService: MarkerService) { }

  /**
   *
   */
  @Post("/create")
  public async createMarker(@Res() response: Response, @Req() request: Request, @Body({ required: true }) markerItem: MarkerItem): Promise<Response> {
    let validator: Validator = new Validator();

    const apiResponse = new ApiResponse<number>(response);

    if (validator.isEmpty(markerItem.cityName)) {
      return apiResponse
        .withResData(0)
        .withStatusCode(HTTP_STATUS_CODE.OK)
        .withServiceStatus(ServerResponseStatus.Error, "citynameempty")
        .build();
    }

    const user: any = request["user"];
    const result = await this.markerService.createMarker(markerItem, user);
    return apiResponse
      .withResData(result)
      .withStatusCode(HTTP_STATUS_CODE.OK)
      .withServiceStatus(ServerResponseStatus.Ok, "")
      .build();
  }

  /**
  *
  */
  @Post("/getMarker")
  public async GetMarkerByLocation(@Res() response: Response, @Body({ required: true }) locationItem: LocationItem): Promise<Response> {
    let validator: Validator = new Validator();

    const apiResponse = new ApiResponse<IMarker>(response);

    const result = await this.markerService.getMarkerByLocation(locationItem);
    return apiResponse
      .withResData(result)
      .withStatusCode(HTTP_STATUS_CODE.OK)
      .withServiceStatus(ServerResponseStatus.Ok, "")
      .build();
  }


  @Get("/getmarkerbyorgid")
  public async GetMarkerByOrgId(@Res() response: Response, @Req() request: Request): Promise<Response> {
    const user: any = request["user"];

    const apiResponse = new ApiResponse<IMarker[]>(response);
    const result = await this.markerService.getMarkerByOrgId(user);
    return apiResponse
      .withResData(result)
      .withStatusCode(HTTP_STATUS_CODE.OK)
      .withServiceStatus(ServerResponseStatus.Ok, "")
      .build();
  }
}
