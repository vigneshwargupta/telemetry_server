import { DBModel } from "../interfaces/dbmodel";
import { IParkingMethod, IParkingMethodModel } from "../interfaces";
import { injectable } from "inversify";
import { ParkingMethodSchema } from "../schema";

@injectable()
export abstract class IParkingMethodModelAction extends DBModel<IParkingMethodModel> {

    constructor() {
        super(ParkingMethodSchema, "ParkingMethod", "parkingmethod");
    }
    
    abstract createParkingMethod(user: IParkingMethod): Promise<Boolean>;
    abstract getAll(): Promise<IParkingMethod[]>;
}
