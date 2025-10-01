import { Schema } from "mongoose";

export let OrganizationPaymentSchema: Schema = new Schema({
    
    orderPaymentId: Number,
    orderId: Number,
    totalAmountPaid: Number,
    transactionNo: String,
    isPaid: String,
    paymentStatus: {
      status: String,
      message: String
    }
  });

