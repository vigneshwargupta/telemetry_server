import { Schema } from "mongoose";

export let BookingSchema: Schema = new Schema({
    
    bookingId: { type: Number, unique: true },
    bookingType: String, // current/advanced booking
    bookingFor: String, // self/others
    latitude: Number,
    longitude: Number,
    userId: { type: Schema.Types.Number, ref: "User" },
    area: String,
    dateOfBooking: { type: Date, default: Date.now()},
    timeOfBooing: { type: Date, default: Date.now()},
    bookingHours: String,
    timeToLeave: { type: String, default: null},
    vehicleNumber: String,
    isActive: String,
    parkingSlotNumber: String,
    parkingOwnerOrgId: Number,
    parkingNumber: String,
    payLater: Boolean,
    isAdvance:Boolean,
    
    dateBookedFor:Date,
    timeToStartAt:Date,

    orderDetail: {
      orderId: Number,
      amount: Number,
      email: String,
      mobileNumber: Number,
      isPaid: Boolean,
    }

  });

