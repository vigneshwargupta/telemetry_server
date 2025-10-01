
import { IParkingType } from "../../interfaces";
import { injectable } from "inversify";
import { IParkingTypeModelAction, ICounterAction } from "../../actions";
import { TYPES } from "../../types/types";
import { IOCContainer } from "../../ioc/ioc.config";

@injectable()
export class ParkingTypeModelAction extends IParkingTypeModelAction {

    private _counterAction: ICounterAction; 

    constructor() { 
        super();
        this._counterAction = IOCContainer.get<ICounterAction>(TYPES.CounterAction);
    }

  /**
   * 
   */
  public async createParkingType(parkingType: IParkingType): Promise<boolean> {
    parkingType.parkingTypeId = await this._counterAction.getNextSequence("parkingTypeId");
    let actualResult = await this.getDBModel.create(parkingType)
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
  public async getAll(): Promise<IParkingType[]> {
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
