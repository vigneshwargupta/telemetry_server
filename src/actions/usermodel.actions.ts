import { IUser, IUserModel } from "../interfaces";
import { DBModel } from "../interfaces/dbmodel";
import { injectable } from "inversify";
import { UserSchema } from "../schema";

@injectable()
export abstract class IUserModelAction extends DBModel<IUserModel> {

    constructor() {
        super(UserSchema, "User", "user");
    }
    
    abstract createUser(user: IUser): Promise<IUser>;
    abstract validateUser(user: IUser): Promise<IUser>;
    abstract updateLastLogin(userId: number): Promise<IUser>;
    abstract getUserById(userId: number): Promise<IUser>;
    abstract getUserByEmail(email: string): Promise<IUser>;
    abstract validateVehicleNumber(bookingType: "self" | "others", vehicleNumber: string, vehicleType: string): Promise<boolean>;
}
