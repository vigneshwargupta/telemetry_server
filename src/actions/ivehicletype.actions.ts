import { DBModel } from "../interfaces/dbmodel";
import { IVehicleType, IVehicleTypeModel } from "../interfaces";
import { injectable } from "inversify";
import { VehicleTypesSchema } from "../schema";

@injectable()
export abstract class IVehicleTypeModelAction extends DBModel<IVehicleTypeModel> {

    constructor() {
        super(VehicleTypesSchema, "VehicleType", "vehicletype");
    }
    
    abstract createVehicleType(vehicleType: IVehicleType): Promise<Boolean>;
    abstract getAll(): Promise<IVehicleType[]>;
}
