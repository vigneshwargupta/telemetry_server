import { Service } from "typedi";
import { InjectRepository } from "typeorm-typedi-extensions";
import { Logger, LoggerService } from "../../logger/logger.service";
import { ParkingMethodItem } from "parking.domain";
import { IParkingMethodModelAction } from "../../actions";
import { IOCContainer } from "../../ioc/ioc.config";
import { TYPES } from "../../types/types";
import { IParkingMethod } from "../../interfaces";


@Service()
export class ParkingMethodService {
  private _parkingMethodModelAction: IParkingMethodModelAction;

  constructor(
    @Logger(__filename) private logger: LoggerService) {
      this._parkingMethodModelAction = IOCContainer.get<IParkingMethodModelAction>(TYPES.ParkingMethodModelAction);
     }


  /**
   * 
   */
  public async getAll(): Promise<ParkingMethodItem[]> {
    let parkingMethodItems: Array<ParkingMethodItem> = new Array<ParkingMethodItem>();

     return await this._parkingMethodModelAction.getAll().then(results => {
      results.forEach(item => {
        let parkingMethodItem: ParkingMethodItem = {
          parkingMethod: item.parkingMethod,
          parkingMethodId: item.parkingMethodId,
          symbol: item.symbol
        };
        parkingMethodItems.push(parkingMethodItem);
      });

      return parkingMethodItems;
    })
    .catch(error => error);
  }

   /**
   * 
   */
  public async createParkingMethod(parkingMethodItem: ParkingMethodItem): Promise<Boolean> {
     // create marker
     let data: IParkingMethod = {
        parkingMethod: parkingMethodItem.parkingMethod,
        symbol: parkingMethodItem.symbol
      };
    return await this._parkingMethodModelAction.createParkingMethod(data);
  }

}
