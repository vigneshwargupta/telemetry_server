import { Service } from "typedi";
import { InjectRepository } from "typeorm-typedi-extensions";
import { Logger, LoggerService } from "../../logger/logger.service";
import { ParkingRulesItem } from "parking.domain";
import { IParkingRuleModelAction } from "../../actions";
import { IOCContainer } from "../../ioc/ioc.config";
import { TYPES } from "../../types/types";
import { IParkingRule, IUser } from "../../interfaces";

@Service()
export class ParkingRulesService {

  private _parkingRuleModelAction: IParkingRuleModelAction;

  constructor(
    @Logger(__filename) private logger: LoggerService) { 
      this._parkingRuleModelAction = IOCContainer.get<IParkingRuleModelAction>(TYPES.ParkingRuleModelAction);
    }


  /**
   * Check if user exists with email
   */
  public async getRulesByParkingRuleId(parkingRuleId: number): Promise<ParkingRulesItem[]> {
    let parkingRulesItems: Array<ParkingRulesItem> = new Array<ParkingRulesItem>();

     return await this._parkingRuleModelAction.getParkingRuleByParkingRuleId(parkingRuleId).then(results => {
      results.forEach(item => {
        let parkingRulesItem: ParkingRulesItem = {
          parkingRuleId: item.parkingRuleId,
          rules: { parkingCharge: item.rule.parkingCharge, parkingRule: item.rule.parkingRule }
        };

        // for peak charges
        let peakStartHours = item.peakCharge.timeStart;
        let peakEndHours = item.peakCharge.timeStart + item.peakCharge.forLength;
        let time = new Date().getHours();

        if (time > peakStartHours && time < peakEndHours ) {
          parkingRulesItem.rules.parkingCharge += item.peakCharge.charge;
          parkingRulesItem.isCongestionChargesAdded = true;
        }

        parkingRulesItems.push(parkingRulesItem);
      });

      return parkingRulesItems;
    })
    .catch(error => error);
    
  }

  /**
   * 
   */
  public async getAll(user: IUser): Promise<ParkingRulesItem[]> {
    let parkingRulesItems: Array<ParkingRulesItem> = new Array<ParkingRulesItem>();

     return await this._parkingRuleModelAction.getAll(user.orgId).then(results => {
      results.forEach(item => {
        let parkingRulesItem: ParkingRulesItem = {
          
          parkingRuleId: item.parkingRuleId,
          rules: { parkingCharge: item.rule.parkingCharge, parkingHourCharges: item.rule.parkingHours, parkingRule: item.rule.parkingRule }
        };
        parkingRulesItems.push(parkingRulesItem);
      });

      return parkingRulesItems;
    })
    .catch(error => error);
    
  }

  public async createParkingRule(parkingRulesItem: ParkingRulesItem, user: IUser): Promise<number> {
    // create marker
    let data: IParkingRule = {
        orgId: user.orgId,
        rule: {parkingCharge: parkingRulesItem.rules.parkingCharge, parkingHours: parkingRulesItem.rules.parkingHourCharges, parkingRule: parkingRulesItem.rules.parkingRule}
    };
    return await this._parkingRuleModelAction.createParkingRule(data);
  }

}
