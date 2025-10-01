import { IJwt } from "./ijwt";
import { Document } from "mongoose";


export interface IJwtModel extends Document, IJwt {
   // if need to customize the Document functions
}
