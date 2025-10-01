import { Schema } from "mongoose";

export let MarkerSchema: Schema = new Schema({
    markerId: {type: Number, require: true, unique: true},
    cityName: String,
    parkingOwner: String,
    orgId: Number,
    //parkingType: { type: Schema.Types.String, ref: "ParkingType" },
    parkingType: { type: String, ref: "ParkingType" },
    parking: [{
        startPoint: {
            lat: Number,
            lon: Number
        },
        endPoint: {
            lat: Number,
            lon: Number
        },
        evenOddRule: Boolean,
        parkingLevel: Number,
        parkingNumber: String,
        evenOddSymbol: String,
        parkingId: {type: Number, require: true},
        parkingRuleId: {type: Number, ref: "ParkingRule" },
        //parkingRuleId: {type: Schema.Types.Number, ref: "ParkingRule" },
        vehicleType: { type: String, ref: "VehicleType" },
        //vehicleType: { type: Schema.Types.String, ref: "VehicleType" },
       
        parkingMethod: String,
        
        parkingNumberPrefix: String,
        startsFrom: Number,
        slotWidth:   {type: Number, default: 2 },
        parkingTypeDefination: {
            noOfPillars: Number,
            noOfFloors: Number,
            pillarWidth: Number,
            pillarLocations: [{
                lat: Number,
                lon: Number
            }]
        },
    }]
  });

