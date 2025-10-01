import { Schema } from "mongoose";

export let VehicleTypesSchema: Schema = new Schema({
    vehicleTypeId: {type: Number, require: true, unique: true},
    vehicleType: String,
    vehicleTypeCode: String
  });

