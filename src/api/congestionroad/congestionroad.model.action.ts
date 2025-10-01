
import { ICongestionRoad } from "../../interfaces";
import { injectable } from "inversify";
import { ICongestionRoadModelAction, ICounterAction } from "../../actions";
import { TYPES } from "../../types/types";
import { IOCContainer } from "../../ioc/ioc.config";

@injectable()
export class CongestionRoadModelAction extends ICongestionRoadModelAction {

    private _counterAction: ICounterAction; 

    constructor() { 
        super();
        this._counterAction = IOCContainer.get<ICounterAction>(TYPES.CounterAction);
    }

  /**
   * 
   */
  public async createCongestionRoad(parkingRules: ICongestionRoad): Promise<number> {
    let actualResult = await this.getDBModel.create(parkingRules)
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
  public async getCongestionRoadByLocation(city: string, area: string): Promise<ICongestionRoad[]> {
    let actualResult = await this.getDBModel.find().and([{city: city}, {area: area}])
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
