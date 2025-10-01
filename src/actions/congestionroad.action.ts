import { DBModel } from "../interfaces/dbmodel";
import { ICongestionRoad, ICongestionRoadModel } from "../interfaces";
import { injectable } from "inversify";
import { CongestionRoadSchema } from "../schema";

@injectable()
export abstract class ICongestionRoadModelAction extends DBModel<ICongestionRoadModel> {

    constructor() {
        super(CongestionRoadSchema, "CongestionRoad", "congestionroad");
    }
    
    abstract createCongestionRoad(parkingRules: ICongestionRoad): Promise<number>;
    abstract getCongestionRoadByLocation(city: string, area: string): Promise<ICongestionRoad[]>; 
}
