
import { IParkingRule } from "../../interfaces";
import { injectable } from "inversify";
import { IParkingRuleModelAction, ICounterAction } from "../../actions";
import { IOCContainer } from "../../ioc/ioc.config";
import { TYPES } from "../../types/types";


@injectable()
export class ParkingRuleModelAction extends IParkingRuleModelAction {

    private _counterAction: ICounterAction; 

    constructor() { 
        super();
        this._counterAction = IOCContainer.get<ICounterAction>(TYPES.CounterAction);
    }

  /**
   * 
   */
  public async createParkingRule(parkingRules: IParkingRule): Promise<number> {
    parkingRules.parkingRuleId = await this._counterAction.getNextSequence("parkingRuleId");

    let actualResult = await this.getDBModel.create(parkingRules)
      .then(result => {
        return result.parkingRuleId;
      })
      .catch(error => { 
        let xtx = error;
      return error;
      });

    return actualResult;
  }

   /**
   *
   */
  public async getParkingRuleByParkingRuleId(parkingRuleId: number): Promise<IParkingRule[]> {

    let actualResult = await this.getDBModel.find({parkingRuleId: parkingRuleId})
      .then(result => {
        if (result && result.length > 0) {
          return result;
        } else {
          return false;
        }
      })
      .catch(error =>  error );

    return actualResult;
  }

  /**
   *
   */
  public async getAll(orgId: number): Promise<IParkingRule[]> {

    let actualResult = await this.getDBModel.find({orgId: orgId})
      .then(result => {
        if (result && result.length > 0) {
          return result;
        } else {
          return null;
        }
      })
      .catch(error =>  error );

    return actualResult;
  }
}
