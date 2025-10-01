
import { IParkingMethod } from "../../interfaces";
import { injectable } from "inversify";
import { IParkingMethodModelAction, ICounterAction } from "../../actions";
import { TYPES } from "../../types/types";
import { IOCContainer } from "../../ioc/ioc.config";

@injectable()
export class ParkingMethodModelAction extends IParkingMethodModelAction {

    private _counterAction: ICounterAction; 

    constructor() { 
        super();
        this._counterAction = IOCContainer.get<ICounterAction>(TYPES.CounterAction);
    }

  /**
   * 
   */
  public async createParkingMethod(parkingMethod: IParkingMethod): Promise<boolean> {
    parkingMethod.parkingMethodId = await this._counterAction.getNextSequence("ParkingMethodId");
    let actualResult = await this.getDBModel.create(parkingMethod)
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
  public async getAll(): Promise<IParkingMethod[]> {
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
