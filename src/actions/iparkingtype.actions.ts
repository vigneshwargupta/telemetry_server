import { DBModel } from "../interfaces/dbmodel";
import { IParkingType, IParkingTypeModel } from "../interfaces";
import { injectable } from "inversify";
import { ParkingTypeSchema } from "../schema";

@injectable()
export abstract class IParkingTypeModelAction extends DBModel<IParkingTypeModel> {

    constructor() {
        super(ParkingTypeSchema, "ParkingType", "parkingtype");
    }
    
    abstract createParkingType(user: IParkingType): Promise<Boolean>;
    abstract getAll(): Promise<IParkingType[]>;
}
