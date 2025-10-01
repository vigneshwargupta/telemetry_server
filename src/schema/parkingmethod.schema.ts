import { Schema } from "mongoose";

export let ParkingMethodSchema: Schema = new Schema({
    parkingMethodId: {type: Number, require: true, unique: true},
    parkingMethod: String,
    symbol: String
  });

