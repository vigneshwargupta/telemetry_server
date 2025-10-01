import { Service } from "typedi";
import { InjectRepository } from "typeorm-typedi-extensions";
import { Logger, LoggerService } from "../../logger/logger.service";
import { ParkingTypesItem } from "parking.domain";
import { IParkingTypeModelAction } from "../../actions";
import { IOCContainer } from "../../ioc/ioc.config";
import { TYPES } from "../../types/types";
import { IParkingType } from "../../interfaces";


@Service()
export class ParkingTypesService {
  private _parkingTypeModelAction: IParkingTypeModelAction;

  constructor(
    @Logger(__filename) private logger: LoggerService) {
      this._parkingTypeModelAction = IOCContainer.get<IParkingTypeModelAction>(TYPES.ParkingTypeModelAction);
     }


  /**
   * 
   */
  public async getAll(): Promise<ParkingTypesItem[]> {
    let parkingTypesItems: Array<ParkingTypesItem> = new Array<ParkingTypesItem>();

     return await this._parkingTypeModelAction.getAll().then(results => {
      results.forEach(item => {
        let parkingTypesItem: ParkingTypesItem = {
          parkingType: item.parkingType,
          parkingTypeId: item.parkingTypeId,
          symbol: item.symbol
        };
        parkingTypesItems.push(parkingTypesItem);
      });

      return parkingTypesItems;
    })
    .catch(error => error);
  }

   /**
   * 
   */
  public async createParkingType(parkingTypesItem: ParkingTypesItem): Promise<Boolean> {
     // create marker
     let data: IParkingType = {
        parkingType: parkingTypesItem.parkingType,
        symbol: parkingTypesItem.symbol
      };
    return await this._parkingTypeModelAction.createParkingType(data);
  }

}
