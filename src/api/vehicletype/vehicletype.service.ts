import { Service } from "typedi";
import { Logger, LoggerService } from "../../logger/logger.service";
import { VehicleTypesItem } from "parking.domain";
import { IVehicleTypeModelAction } from "../../actions";
import { IOCContainer } from "../../ioc/ioc.config";
import { TYPES } from "../../types/types";
import { IVehicleType } from "../../interfaces";


@Service()
export class VehicleTypeService {
  private _vehicleTypeModelAction: IVehicleTypeModelAction;

  constructor(
    @Logger(__filename) private logger: LoggerService) {
      this._vehicleTypeModelAction = IOCContainer.get<IVehicleTypeModelAction>(TYPES.VehicleTypeModelAction);
     }


  /**
   * 
   */
  public async getAll(): Promise<VehicleTypesItem[]> {
    let vehicleTypesItems: Array<VehicleTypesItem> = new Array<VehicleTypesItem>();

     return await this._vehicleTypeModelAction.getAll().then(results => {
      results.forEach(item => {
        let vehicleTypeItem: VehicleTypesItem = {
          vehicleType: item.vehicleType,
          vehicleTypeId: item.vehicleTypeId,
          vehicleTypeCode: item.vehicleTypeCode
        };
        vehicleTypesItems.push(vehicleTypeItem);
      });

      return vehicleTypesItems;
    })
    .catch(error => error);
  }

   /**
   * 
   */
  public async createVehicleType(vehicleTypeItem: VehicleTypesItem): Promise<Boolean> {
     // create marker
     let data: IVehicleType = {
        vehicleType: vehicleTypeItem.vehicleType,
        vehicleTypeCode: vehicleTypeItem.vehicleTypeCode
      };
    return await this._vehicleTypeModelAction.createVehicleType(data);
  }

}
