import {
  Body, Get, Post, Res, Req,
  JsonController, Param, NotFoundError,
  BadRequestError, Authorized
} from "routing-controllers";
import { Response, Request } from "express";
import { Validator } from "class-validator";
import { ApiResponse, HTTP_STATUS_CODE } from "../../handlers/api.response.handler";
import { BookingService } from "./booking.service";
import { BookingItem } from "parking.domain";
import { IUser } from "../../interfaces";
import { AsyncNotifyService } from "../../notifyservice/asyncNotifyService";
import { ASYNCCALL } from "../../events/asyncCalls";
import { ServerResponseStatus } from "../../response/server.response.status";

@JsonController("/booking/")
@Authorized()
export class BookingController {

  constructor(private _bookingService: BookingService, private _asyncService: AsyncNotifyService) { }

  /**
   * GET request to get user by ID
   */
  @Get()
  public async getBookingByUserEmail(@Res() response: Response, @Req() request: Request): Promise<Response> {

    const user: any = request["user"];
    const apiResponse = new ApiResponse<BookingItem[]>(response);
    const bookingItems = await this._bookingService.getBookingByEmail(user.id);

    return apiResponse
    .withResData(bookingItems)
    .withStatusCode(HTTP_STATUS_CODE.OK)
    .withServiceStatus(ServerResponseStatus.Ok, "")
    .build();
  }


  /**
   * POST request to create a new user in database
   */
  @Post("create")
  public async createBooking(@Res() response: Response, @Req() request: Request, @Body({ required: true }) bookingItem: BookingItem): Promise<Response> {

    const user: IUser = request["user"];
    const authorizationHeader = request.get("authorization");
    let error: string;
    const validator = new Validator();

    const apiResponse = new ApiResponse<BookingItem>(response);

    if (validator.isEmpty(bookingItem.longitude)) {
       error = "longitudeempty";
    }
    if (validator.isEmpty(bookingItem.latitude)) {
      error = "latitudeempty";
    }

    if(error) {
      return apiResponse
      .withResData(bookingItem)
      .withStatusCode(HTTP_STATUS_CODE.OK)
      .withServiceStatus(ServerResponseStatus.Error, error)
      .build(); 
    }

    let result = await this._bookingService.createBooking(bookingItem, user);

    if (result.bookingId > 0) {
      this._asyncService.AsyncCall(result, authorizationHeader, ASYNCCALL.SlotBooked).then(() => { });
    }

    return apiResponse
      .withResData(result)
      .withStatusCode(HTTP_STATUS_CODE.OK)
      .withServiceStatus(ServerResponseStatus.Ok, "")
      .build();
  }
}

