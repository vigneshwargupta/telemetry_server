import { Document } from "mongoose";
import { IMarker } from "./imarker";


export interface IMarkerModel extends Document, IMarker {
   // if need to customize the Document functions
}
