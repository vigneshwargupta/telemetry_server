import { DBModel } from "../interfaces/dbmodel";
import { IParkingRule, IParkingRuleModel } from "../interfaces";
import { injectable } from "inversify";
import { ParkingRulesSchema } from "../schema";

@injectable()
export abstract class IParkingRuleModelAction extends DBModel<IParkingRuleModel> {

    constructor() {
        super(ParkingRulesSchema, "ParkingRule", "parkingrule");
    }
    
    abstract createParkingRule(parkingRules: IParkingRule): Promise<number>;
    abstract getParkingRuleByParkingRuleId(parkingRuleId: number): Promise<IParkingRule[]>;
    abstract getAll(orgId: number): Promise<IParkingRule[]>;
}
