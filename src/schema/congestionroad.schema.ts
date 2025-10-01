import { Schema } from "mongoose";

export let CongestionRoadSchema: Schema = new Schema({
  roadLocation: {
    lat: Number,
    lon: Number
 },
 area: String,
 city: String,
  charge: Number,
  startTime: Number,
  forLong: Number,
  excemptions: [],
});

