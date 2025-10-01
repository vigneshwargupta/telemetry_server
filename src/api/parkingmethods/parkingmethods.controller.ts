import {
     Get, Res,
    JsonController, Param, NotFoundError,
     Authorized,
     Req
  } from "routing-controllers";
  import { Response, Request } from "express";
  import { ApiResponse, HTTP_STATUS_CODE } from "../../handlers/api.response.handler";
  import { ParkingMethodService } from "./parkingmethods.service";
import { ServerResponseStatus } from "../../response/server.response.status";
import { ParkingItem, ParkingMethodItem } from "parking.domain";
  
  @JsonController("/parkingmethod/")
  @Authorized()
  export class ParkingMethodsController {
  
    constructor(private _parkingMethodsServiceService: ParkingMethodService) { }
  
    /**
     * GET request to get user by ID
     */
    @Get("getall")
    public async getAll(@Res() response: Response, @Req() request: Request): Promise<Response> {
      const user: any = request["user"];

      const apiResponse = new ApiResponse<ParkingMethodItem[]>(response);

      const parkingMethodItems = await this._parkingMethodsServiceService.getAll();
      if (!parkingMethodItems) {
        throw new NotFoundError("User not found");
      }
      return apiResponse
        .withResData(parkingMethodItems)
        .withStatusCode(HTTP_STATUS_CODE.OK)
        .withServiceStatus(ServerResponseStatus.Ok, "")
        .build();
    }
  }
  
