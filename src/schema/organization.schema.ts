import { Schema } from "mongoose";

export let OrganizationSchema: Schema = new Schema({
    
    orgId: Number,
    orgDescription: String,
    orgCode: String,
    isAllowedAdvanceBooking: Boolean,
    unbockSlotTime: Number,
    isPayLater: Boolean,
    parkingId: Number,

    orgDetail: {
      ownerName: String,
      bankAccount: String,
      bankName: String,
      accountHolderName: String
    }
  });

