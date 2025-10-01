import { IBooking } from "./ibooking";
import { Document } from "mongoose";


export interface IBookingModel extends Document, IBooking {
   // if need to customize the Document functions
}
