import { Schema } from "mongoose";

export let ParkingRulesSchema: Schema = new Schema({
  parkingRuleId: Number,
  orgId: {type: Number, require: true},
  rule: {
    parkingCharge: Number,
    parkingRule: String, // hour/daily/monthly basis
    parkingHours: Number // if hour then for 2/3..
  },
  overtimeCharge: {
    parkingCharge: Number,
    parkingRule: String, // hour/daily/monthly basis
    parkingHours: Number
  },
  peakCharge: {
    charge: Number,
    timeStart: Number, // 9 / 10 in 24 hr clock
    forLength: Number,
  }
});

