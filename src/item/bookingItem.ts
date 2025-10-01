import { OrderItem } from "./OrderItem";

export class BookingItem {
    id?: number;
    bookingId?: number;
    userId?: number;
    bookingType?: string;
    bookingFor?: "self" | "others"; // self/others
    latitude?: number;
    longitude?: number;
    isActive?: boolean;
    vehicleNumber?: string;
    area?: string;
    dateOfBooking?: Date;
    timeOfBooing?: Date;
    bookingHours?: string;
    parkingSlotNumber?: string;
    parkingOwnerOrgId?: number;
    parkingNumber?: string;
    payLater?: boolean;
    orderDetail?: OrderItem;
    isAdvance?: boolean;
}
