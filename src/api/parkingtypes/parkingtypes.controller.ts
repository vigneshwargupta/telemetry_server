import {
     Get, Res, Req,
    JsonController, Param, NotFoundError,
     Authorized
  } from "routing-controllers";
  import { Response, Request } from "express";
  import { ApiResponse, HTTP_STATUS_CODE } from "../../handlers/api.response.handler";
  import { ParkingTypesService } from "./parkingtypes.service";
import { ServerResponseStatus } from "../../response/server.response.status";
  
  @JsonController("/parkingtypes/")
  @Authorized()
  export class ParkingTypesController {
  
    constructor(private _parkingTypesService: ParkingTypesService) { }
  
    /**
     * GET request to get user by ID
     */
    @Get("getall")
    public async getAll(@Res() response: Response, @Req() request: Request): Promise<Response> {
      const user: any = request["user"];

      const parkingTypesItems = await this._parkingTypesService.getAll();
      if (!parkingTypesItems) {
        throw new NotFoundError("not found");
      }
      return new ApiResponse(response)
        .withResData(parkingTypesItems)
        .withStatusCode(HTTP_STATUS_CODE.OK)
        .withServiceStatus(ServerResponseStatus.Ok, "")
        .build();
    }
  }
  
