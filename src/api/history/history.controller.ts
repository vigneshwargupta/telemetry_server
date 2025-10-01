import { HistoryService } from './history.service';
import { BookingItem } from 'parking.domain';
import { UserItem } from 'parking.domain';
import { IUser } from 'interfaces';
import {
    Body, Post, Res,
    JsonController, Authorized, Req,Get
  } from "routing-controllers";
import { Request, Response } from "express";
import { ApiResponse, HTTP_STATUS_CODE } from "../../handlers/api.response.handler";
import { AsyncNotifyService } from "../../notifyservice/asyncNotifyService";
import { ASYNCCALL } from "../../events/asyncCalls";
import { ServerResponseStatus } from "../../response/server.response.status";

@JsonController("/history/")
@Authorized()
export class SlotsController {

    constructor(private _asyncService: AsyncNotifyService, private _historyService: HistoryService) { }

  /**
   * POST request to get history
   */
  @Post("getHistory")
  public async bookSlot(@Req() request: Request, @Res() response: Response, @Body({ required: true }) userItem: UserItem): Promise<Response> {

    // need to find the proper place to extract the token from request via decorators.
    // const user: IUser = request["user"];
    const user = request["user"];//here this returns user object with id attribute
    user.userId = user.id; 

    const authorizationHeader = request.get("authorization");
    let result = user as IUser;

    this._asyncService.AsyncCall(result, authorizationHeader, ASYNCCALL.GetBookingHistory).then(() => { });

    return new ApiResponse(response)
      .withData(result)
      .withStatusCode(HTTP_STATUS_CODE.CREATED)
      .build();
  }
}