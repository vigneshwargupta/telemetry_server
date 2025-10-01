import { IOrganizationModel, IOrganization } from "../interfaces";
import { DBModel } from "../interfaces/dbmodel";
import { injectable } from "inversify";
import { OrganizationSchema } from "../schema";

@injectable()
export abstract class IOrganizationModelAction extends DBModel<IOrganizationModel> {

    constructor() {
        super(OrganizationSchema, "Organization", "organization");
    }
    
    abstract createOrganization(user: IOrganization): Promise<number>;
    abstract getOrganizationById(orgId: number): Promise<IOrganization>;
}
