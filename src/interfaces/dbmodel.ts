import { Model, Document, model, Schema } from "mongoose";
import { injectable, unmanaged } from "inversify";

@injectable()
export abstract class DBModel<T extends Document> { 

    private _dbModel: Model<T>;

    protected get getDBModel(): Model<T> {
      return this._dbModel;
    }

    // @unmanaged(): is importatnt to tell inversify that these constructor parameters managed by user not container.
    // otherwise from derived calss we have to pass all parameters .
    constructor(@unmanaged() dbSchema: Schema, @unmanaged() document: string, @unmanaged() collectionName: string) { 
        this._dbModel = model<T>(document, dbSchema, collectionName);
    }
}
