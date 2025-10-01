import { Schema } from "mongoose";

export let ParkingTypeSchema: Schema = new Schema({
    parkingTypeId: {type: Number, require: true, unique: true},
    parkingType: String,
    symbol: String
  });

