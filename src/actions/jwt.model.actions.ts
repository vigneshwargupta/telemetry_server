import { DBModel } from "../interfaces/dbmodel";
import { IJwtModel, IJwt } from "../interfaces";
import { injectable } from "inversify";
import { TokenSchema } from "../schema";

@injectable()
export abstract class IJwtModelAction extends DBModel<IJwtModel> {

    constructor() {
        super(TokenSchema, "Token", "token");
    }
    
    abstract createToken(user: IJwt): Promise<Boolean>;
    abstract getTokenWithUser(token: string): Promise<IJwt>;
    abstract updateToken(jwt: IJwt): Promise<IJwt>;
}
