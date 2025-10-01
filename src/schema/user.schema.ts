import { Schema } from "mongoose";

export let UserSchema: Schema = new Schema({
    userId: {type: Number, require: true, unique: true},
    orgId: {type: Number, require: true},
    userTypes: [],
    name: String,
    email: {type: String, require: true, unique: true},
    password: String,
    isActive: {type: String, default: "N"},
    vehicles: [{
      vehicleType: String,
      vehicleNumber: String,
    }] ,
    lastLogin: Date,
    createdAt: { type: Date, default: Date.now },
    updatedAt: Date,
    deletedAt: Date
  });

