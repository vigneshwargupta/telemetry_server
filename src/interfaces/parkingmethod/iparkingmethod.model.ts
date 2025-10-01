import { Document } from "mongoose";
import { IParkingMethod } from "./iparkingmethod";


export interface IParkingMethodModel extends Document, IParkingMethod {
   // if need to customize the Document functions
}
