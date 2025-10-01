import { BookingItem } from './../item/bookingItem';
import { UserItem } from 'parking.domain';
import { DBModel } from "../interfaces/dbmodel";
import { IBookingModel, IBooking } from "../interfaces";
import { injectable } from "inversify";
import { BookingSchema } from "../schema";

@injectable()
export abstract class IBookingModelAction extends DBModel<IBookingModel> {

    constructor() {
        super(BookingSchema, "Booking", "booking");
    }
    
    abstract createBooking(user: IBooking): Promise<number>;
    abstract updateBooking(booking: IBooking): Promise<boolean>;
    abstract getBookingByUserId(userId: number): Promise<IBooking[]>;
    abstract getBookingByVehicleNumber(vechileNumber:string, slotUnblockMinutes:number): Promise<IBooking[]>;
    abstract getAdvanceBookings(usetItem: UserItem): Promise<IBooking[]>;
    abstract activateBooking(bookingItem: BookingItem): Promise<IBooking>
}
