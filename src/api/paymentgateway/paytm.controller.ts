import {
  Body, Post, Res, Req,
  JsonController,
  Authorized
} from "routing-controllers";
import { Response, Request } from "express";
import { ApiResponse, HTTP_STATUS_CODE } from "../../handlers/api.response.handler";
import { PaytmService } from "./paytm.service";
import { OrderItem } from "../../item/OrderItem";

@JsonController("/paytm/")
@Authorized()
export class PaytmController {

  constructor(private paytmService: PaytmService) { }

  /**
   *
   */
  @Post("generatechecksum")
  public async generateChecksum(@Res() response: Response, @Req() request: Request, @Body({ required: true }) orderItem: OrderItem): Promise<Response> {

    const result = await this.paytmService.createChecsum(orderItem);
    return new ApiResponse(response)
      .withData(result)
      .withStatusCode(HTTP_STATUS_CODE.CREATED)
      .build();
  }

  /**
*
*/
  @Post("verifychecksum")
  public async verifyChecksum(@Res() response: Response, @Req() request: Request, @Body({ required: true }) orderItem: OrderItem): Promise<Response> {

    const result = await this.paytmService.verifyChecksum("", "");
    return new ApiResponse(response)
      .withData(result)
      .withStatusCode(HTTP_STATUS_CODE.CREATED)
      .build();
  }
}
