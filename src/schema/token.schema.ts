import { Schema } from "mongoose";

export let TokenSchema: Schema = new Schema({
    
    token: String,
    issuedAt: { type: Date, default: Date.now },
    lastTimeRefreshed: { type: Date, default: Date.now },
    agent: String,
    email: String,
    createdBy: { type: Schema.Types.Number, ref: "User" }
  });

