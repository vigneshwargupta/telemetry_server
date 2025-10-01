import { Document } from "mongoose";
import { IVehicleType } from "./ivehicletype";


export interface IVehicleTypeModel extends Document, IVehicleType  {
   // if need to customize the Document functions
}
