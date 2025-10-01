import { Document } from "mongoose";
import { IParkingRule } from "./iparkingrules";


export interface IParkingRuleModel extends Document, IParkingRule {
   // if need to customize the Document functions
}
