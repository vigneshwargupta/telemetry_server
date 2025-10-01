import {
  Body, Get, Post, Res, Req,
  JsonController,
  Authorized
} from "routing-controllers";
import { Response, Request } from "express";
import { ApiResponse, HTTP_STATUS_CODE } from "../../handlers/api.response.handler";
import { ParkingRulesService } from "./parkingrules.service";
import { ParkingRulesItem } from "parking.domain";
import { ServerResponseStatus } from "../../response/server.response.status";

@JsonController("/parkingrules/")
@Authorized()
export class ParkingRulesController {

  constructor(private parkingRulesService: ParkingRulesService) { }

  /**
 *
 */
  @Post("create")
  public async createRules(@Res() response: Response, @Req() request: Request, @Body({ required: true }) parkingRulesItem: ParkingRulesItem): Promise<Response> {

    const user: any = request["user"];
    const apiResponse = new ApiResponse<number>(response);

    const result = await this.parkingRulesService.createParkingRule(parkingRulesItem, user);
    return apiResponse
      .withResData(result)
      .withStatusCode(HTTP_STATUS_CODE.CREATED)
      .withServiceStatus(ServerResponseStatus.Ok, "")
      .build();
  }

  @Get("getbyorgid")
  public async getAll(@Res() response: Response, @Req() request: Request): Promise<Response> {
    const user: any = request["user"];
    const apiResponse = new ApiResponse<ParkingRulesItem[]>(response);

    const result = await this.parkingRulesService.getAll(user);

    return apiResponse
      .withResData(result)
      .withStatusCode(HTTP_STATUS_CODE.OK)
      .withServiceStatus(ServerResponseStatus.Ok, "")
      .build();
  }
}

