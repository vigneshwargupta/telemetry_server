import { Document } from "mongoose";
import { ICongestionRoad } from "./congestionroad";


export interface ICongestionRoadModel extends Document, ICongestionRoad {
   // if need to customize the Document functions
}
