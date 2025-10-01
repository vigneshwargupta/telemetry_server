import { Document } from "mongoose";

export abstract class DBDocument extends Document {
    documentName: string;
    collectionName: string;
}
