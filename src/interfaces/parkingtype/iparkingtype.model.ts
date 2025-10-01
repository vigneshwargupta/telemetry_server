import { Document } from "mongoose";
import { IParkingType } from "./iparkingtype";


export interface IParkingTypeModel extends Document, IParkingType {
   // if need to customize the Document functions
}
