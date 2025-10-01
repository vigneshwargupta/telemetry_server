import { Service } from "typedi";
import { InjectRepository } from "typeorm-typedi-extensions";
import { Logger, LoggerService } from "../../logger/logger.service";
import { ParkingRulesItem } from "parking.domain";
import { IParkingRuleModelAction } from "../../actions";
import { IOCContainer } from "../../ioc/ioc.config";
import { TYPES } from "../../types/types";
import { IParkingRule, IUser } from "../../interfaces";
import { OrderItem } from "item/OrderItem";

let paytm_checksum = require("../../paymentgateway/paytmIntegration/paytm/checksum");
let paytm_config = require("../../paymentgateway/paytmIntegration/paytm/paytm_config").paytm_config;
let querystring = require("querystring");

@Service()
export class PaytmService {

  private _parkingRuleModelAction: IParkingRuleModelAction;

  constructor(
    @Logger(__filename) private logger: LoggerService) {
    this._parkingRuleModelAction = IOCContainer.get<IParkingRuleModelAction>(TYPES.ParkingRuleModelAction);
  }


  /**
   * Check if user exists with email
   */
  public async createChecsum(orderItem: OrderItem): Promise<string> {
    let promises =  new Promise<string>((resolve, reject) => {
      if (orderItem) {
        let paramarray = {};
        orderItem.MId = paramarray["MID"] = paytm_config.MID; // Provided by Paytm
        paramarray["ORDER_ID"] = orderItem.orderId.toString(); // unique OrderId for every request
        orderItem.CustId = paramarray["CUST_ID"] = paytm_config.MERCHANT_KEY;  // unique customer identifier 
        orderItem.IndustryTypeId = paramarray["INDUSTRY_TYPE_ID"] = paytm_config.INDUSTRY_TYPE_ID; // Provided by Paytm
        orderItem.ChannelId = paramarray["CHANNEL_ID"] = paytm_config.CHANNEL_ID; // Provided by Paytm
        paramarray["TXN_AMOUNT"] = "1.00"; // transaction amount
        orderItem.website = paramarray["WEBSITE"] = paytm_config.WEBSITE; // Provided by Paytm
        paramarray["CALLBACK_URL"] = "https://goparkserver.com/paytm/callback?ORDER_ID=" + orderItem.orderId.toString();// Provided by Paytm
        orderItem.email = paramarray["EMAIL"] = "abc@gmail.com"; // customer email id
        orderItem.mobileNo = paramarray["MOBILE_NO"] = "9999999999"; // customer 10 digit mobile no.

        paytm_checksum.genchecksum(paramarray, paytm_config.MERCHANT_KEY, function (err, checksum) {
          // console.log("Checksum: ", checksum, "\n");
          let item = JSON.stringify(checksum);
          if(item) {
            resolve(item);
          } else {
            reject();
        }
        });
      }
    });

    
    return promises
    .then(data => {
        return data;
    });
  }

  public async createChecsumTest(orderItem: OrderItem): Promise<any> {

        let paramarray = {};
        orderItem.MId = paramarray["MID"] = paytm_config.MID; // Provided by Paytm
        paramarray["ORDER_ID"] = orderItem.orderId.toString(); // unique OrderId for every request
        orderItem.CustId = paramarray["CUST_ID"] = paytm_config.MERCHANT_KEY;  // unique customer identifier 
        orderItem.IndustryTypeId = paramarray["INDUSTRY_TYPE_ID"] = paytm_config.INDUSTRY_TYPE_ID; // Provided by Paytm
        orderItem.ChannelId = paramarray["CHANNEL_ID"] = paytm_config.CHANNEL_ID; // Provided by Paytm
        paramarray["TXN_AMOUNT"] = "1.00"; // transaction amount
        orderItem.website = paramarray["WEBSITE"] = paytm_config.WEBSITE; // Provided by Paytm
        // paramarray["CALLBACK_URL"] = "https://goparkserver.com/paytm/callback?ORDER_ID=" + orderItem.orderId.toString();// Provided by Paytm
        orderItem.email = paramarray["EMAIL"] = "abc@gmail.com"; // customer email id
        orderItem.mobileNo = paramarray["MOBILE_NO"] = "9999999999"; // customer 10 digit mobile no.

     paytm_checksum.genchecksum(paramarray, paytm_config.MERCHANT_KEY, function (err, checksum) {
         
         let result = new Promise<string>((resolve, reject) => {
            if (checksum) {
          // console.log("Checksum: ", checksum, "\n");
          let deal =  JSON.stringify(checksum);
          resolve(deal);
      } else {
        reject();
      }
    });
        });
  }


  public async verifyChecksum(decodedBody: any, checksum: any): Promise<boolean> {

    let isValid: boolean;

    if (paytm_checksum.verifychecksum(decodedBody, paytm_config.MERCHANT_KEY, checksum)) {
      isValid = true;
    }

    return await isValid;
  }
}
