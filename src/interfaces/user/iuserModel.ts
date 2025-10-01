import { IUser } from "./iuser";
import { Document } from "mongoose";


export interface IUserModel extends Document, IUser {
   // if need to customize the Document functions
}
