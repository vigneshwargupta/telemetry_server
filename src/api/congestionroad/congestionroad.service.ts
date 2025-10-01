import { Service } from "typedi";
import { Logger, LoggerService } from "../../logger/logger.service";
import { CongestionRoadItem } from "parking.domain";
import { ICongestionRoadModelAction } from "../../actions";
import { TYPES } from "../../types/types";
import { IOCContainer } from "../../ioc/ioc.config";
import { ICongestionRoad } from "../../interfaces";

@Service()
export class CongestionRoadService {

  private _congestionRoadModelAction: ICongestionRoadModelAction;
  constructor(
    @Logger(__filename) private logger: LoggerService) {
      this._congestionRoadModelAction = IOCContainer.get<ICongestionRoadModelAction>(TYPES.CongestionRoadModelAction);
     }


  /**
   *
   */
  public async createCongestion(congestionRoadItem: CongestionRoadItem): Promise<number> {

    let congestionRoad: ICongestionRoad = {
        area: congestionRoadItem.area,
        city: congestionRoadItem.city,
        forLong : congestionRoadItem.forLong,
        roadLocation: { lon: congestionRoadItem.lon, lat: congestionRoadItem.lat},
        charge: congestionRoadItem.charge,
        excemptions: congestionRoadItem.excemptions,
        startTime: congestionRoadItem.time
    };

    const id = await this._congestionRoadModelAction.createCongestionRoad(congestionRoad);

    return id;
  }

  /**
   *  
   */
  public async getCongestionRoadByLocation(city: string, area: string): Promise<ICongestionRoad[]> {
 
    let congestionRoad = await this._congestionRoadModelAction.getCongestionRoadByLocation(city, area);

    return congestionRoad;
  }
}
