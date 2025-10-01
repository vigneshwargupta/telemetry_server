import {
     Get, Res,
    JsonController, Param, NotFoundError,
     Authorized
  } from "routing-controllers";
  import { Response } from "express";
  import { ApiResponse, HTTP_STATUS_CODE } from "../../handlers/api.response.handler";
  import { VehicleTypeService } from "./VehicleType.service";
import { VehicleTypesItem } from "parking.domain";
import { ServerResponseStatus } from "../../response/server.response.status";
  
  @JsonController("/vehicletype/")
  @Authorized()
  export class VehicleTypeController {
  
    constructor(private _vehicleTypeService: VehicleTypeService) { }
  
    /**
     * GET request to get user by ID
     */
    @Get("getall")
    public async getAll(@Res() response: Response): Promise<Response> {
      const apiResponse = new ApiResponse<VehicleTypesItem[]>(response);

      const vehicleTypeItems = await this._vehicleTypeService.getAll();
    
      return apiResponse
        .withResData(vehicleTypeItems)
        .withStatusCode(HTTP_STATUS_CODE.OK)
        .withServiceStatus(ServerResponseStatus.Ok, "")
        .build();
    }
  }
  
