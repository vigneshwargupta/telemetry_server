
import { IVehicleType } from "../../interfaces";
import { injectable } from "inversify";
import { IVehicleTypeModelAction, ICounterAction } from "../../actions";
import { TYPES } from "../../types/types";
import { IOCContainer } from "../../ioc/ioc.config";

@injectable()
export class VehicleTypeModelAction extends IVehicleTypeModelAction {

    private _counterAction: ICounterAction; 

    constructor() { 
        super();
        this._counterAction = IOCContainer.get<ICounterAction>(TYPES.CounterAction);
    }

  /**
   * 
   */
  public async createVehicleType(vehicleType: IVehicleType): Promise<boolean> {
    vehicleType.vehicleTypeId = await this._counterAction.getNextSequence("vehicleTypeId");
    let actualResult = await this.getDBModel.create(vehicleType)
      .then(result => {
        if (result) {
            return true;
        }
      })
      .catch(error => { 
        let xtx = error;
      return error;
      });

    return actualResult;
  }

  /***
   * 
   */
  public async getAll(): Promise<IVehicleType[]> {
    let actualResult = await this.getDBModel.find()
      .then(result => {
        if (result) {
            return result;
        }
      })
      .catch(error => { 
        let xtx = error;
      return error;
      });

    return actualResult;
  }
}
