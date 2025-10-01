import { DBModel } from "../interfaces/dbmodel";
import { IBookingModel, IBooking } from "../interfaces";
import { injectable } from "inversify";
import { BookingSchema } from "../schema";

@injectable()
export abstract class IHistoryModelAction extends DBModel<IBookingModel> {

    constructor() {
        super(BookingSchema, "Booking", "booking");
    }
    
    abstract getAllBookingByUserId(userId: number): Promise<IBooking[]>; 
}
