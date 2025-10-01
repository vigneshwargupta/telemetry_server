import { Schema } from "mongoose";

export let CounterSchema: Schema = new Schema({
    _id: {type: String, required: true},
    seq: { type: Number, default: 1 }
});


