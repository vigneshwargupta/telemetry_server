import { BookingItem } from './../../item/bookingItem';
import { SlotsService } from './slots.service';
import {
  Body, Post, Res,
  JsonController, Authorized, Req,Get
} from "routing-controllers";
import { Request, Response } from "express";
import { ApiResponse, HTTP_STATUS_CODE } from "../../handlers/api.response.handler";
import { AsyncNotifyService } from "../../notifyservice/asyncNotifyService";
import { ASYNCCALL } from "../../events/asyncCalls";
import { BookingService } from "../booking/booking.service";
import { LocationItem, SlotStatusItem, UserItem } from "parking.domain";
import { IUser } from "../../interfaces";
import { SlotStatus } from "parking.domain/constants";
import { ServerResponseStatus } from "../../response/server.response.status";

@JsonController("/slots/")
@Authorized()
export class SlotsController {

  constructor(private _asyncService: AsyncNotifyService, private _bookingService: BookingService, private _slotService: SlotsService) { }

  /**
   * POST request to get parking slots
   */
  @Post("getslots")
  public async getSlots(@Req() request: Request, @Res() response: Response, @Body({ required: true }) userLocation: LocationItem): Promise<Response> {

    // need to find the proper place to extract the token from request via decorators.
    const authorizationHeader = request.get("authorization");
    this._asyncService.AsyncCall(userLocation, authorizationHeader, ASYNCCALL.GetPartkingSlots);

    return new ApiResponse(response)
      .withData(" ")
      .withStatusCode(HTTP_STATUS_CODE.OK)
      .build();
  }

  /**
   * POST request to get parking space list locationItem
   */
  @Post("spacelist")
  public async getSpaceList(@Req() request: Request, @Res() response: Response, @Body({ required: true }) userLocation: LocationItem): Promise<Response> {

    // need to find the proper place to extract the token from request via decorators.
    const authorizationHeader = request.get("authorization");
    this._asyncService.AsyncCall(userLocation, authorizationHeader, ASYNCCALL.GetSpaceNames);

    return new ApiResponse(response)
      .withData(" ")
      .withStatusCode(HTTP_STATUS_CODE.OK)
      .build();
  }

  /**
   * POST request to activate slot
   */
   @Post("activate")
   public async activateSlot(@Req() request: Request, @Res() response: Response, @Body({ required: true }) bookingItem: BookingItem): Promise<Response> {
 
     // need to find the proper place to extract the token from request via decorators.
     const authorizationHeader = request.get("authorization");
     const result = await this._bookingService.activateBooking(bookingItem);
     this._asyncService.AsyncCall(result, authorizationHeader, ASYNCCALL.ActivateBooking);
 
     return new ApiResponse(response)
       .withData(" ")
       .withStatusCode(HTTP_STATUS_CODE.OK)
       .build();
   }

  /**
  * POST request to get parking slots
  */
  @Post("bookslot")
  public async bookSlot(@Req() request: Request, @Res() response: Response, @Body({ required: true }) bookingItem: BookingItem): Promise<Response> {

    // need to find the proper place to extract the token from request via decorators.
    // const user: IUser = request["user"];
    const user: any = request["user"];
    const authorizationHeader = request.get("authorization");
    bookingItem.userId = user.id;
    let result = await this._bookingService.createBooking(bookingItem, user);
    
    //console.log('this was called------------------------------------------------------------')
    // setTimeout(() => {
    //   this._slotService.updateSlotUnBookedCache(bookingItem).then(()=>{
    //     this._asyncService.AsyncCall(result, authorizationHeader, ASYNCCALL.SlotUnBooked);
    //   });

  
    // }, 5000);

    this._asyncService.AsyncCall(result, authorizationHeader, ASYNCCALL.SlotBooked).then(() => { });

    return new ApiResponse(response)
      .withData(result)
      .withStatusCode(HTTP_STATUS_CODE.CREATED)
      .build();
  }

  @Post("getAdvanceBookings")
  public async getBookings(@Req() request: Request, @Res() response: Response, @Body({ required: true }) userItem: UserItem): Promise<Response> {

    // need to find the proper place to extract the token from request via decorators.
    const user: IUser = request["user"];
    const authorizationHeader = request.get("authorization");
    let result = await this._bookingService.getAdvanceBookings(userItem);
    
    this._asyncService.AsyncCall(result, authorizationHeader, ASYNCCALL.AdvanceBookings).then(() => { });

    return new ApiResponse(response)
      .withData(result)
      .withStatusCode(HTTP_STATUS_CODE.CREATED)
      .build();
  }

  /**
* POST request to get parking slots
*/
  @Post("unbookslot")
  public async unBookSlot(@Req() request: Request, @Res() response: Response, @Body({ required: true }) bookingItem: BookingItem): Promise<Response> {

    // need to find the proper place to extract the token from request via decorators.
    const authorizationHeader = request.get("authorization");
    
    let result = await this._bookingService.updateBookingToUnPark(bookingItem);
    this._slotService.updateSlotUnBookedCache(bookingItem).then(()=>{
          this._asyncService.AsyncCall(result, authorizationHeader, ASYNCCALL.SlotUnBooked);
        });


    return new ApiResponse(response)
      .withData(result)
      .withStatusCode(HTTP_STATUS_CODE.CREATED)
      .build();
  }

   /**
* POST request to get parking slots
*/
  @Post("slotstatus")
  public async slotStatus(@Req() request: Request, @Res() response: Response, @Body({ required: true }) slotStatus: SlotStatusItem): Promise<Response> {

  // need to find the proper place to extract the token from request via decorators.
  const authorizationHeader = request.get("authorization");

  this._asyncService.AsyncCall(slotStatus, authorizationHeader, ASYNCCALL.SlotStatus);


  return new ApiResponse<String>(response)
    .withResData("OK")
    .withStatusCode(HTTP_STATUS_CODE.OK)
    .withServiceStatus(ServerResponseStatus.Ok, "")
    .build();
  }

  //post request to get owner slots.
  @Get("getOwnerSlots")
  public async getOwnerSlots(@Req() request: Request, @Res() response: Response): Promise<Response>
  {
    const authorizationHeader = request.get("authorization");
    let user: IUser = request["user"];

    this._asyncService.AsyncCall(user, authorizationHeader, ASYNCCALL.GetOwnerSlots);


    return new ApiResponse(response)
      .withData(" ")
      .withStatusCode(HTTP_STATUS_CODE.OK)
      .build();
  }
}


