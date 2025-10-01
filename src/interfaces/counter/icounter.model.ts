import { ICounter } from "./icounter";
import { Document } from "mongoose";


export interface ICounterModel extends Document, ICounter {
   // if need to customize the Document functions

}
