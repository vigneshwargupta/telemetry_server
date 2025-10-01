import { IOrganization } from "./iorganization";
import { Document } from "mongoose";


export interface IOrganizationModel extends Document, IOrganization {
   // if need to customize the Document functions
}
