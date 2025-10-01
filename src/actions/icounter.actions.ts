import { DBModel } from "../interfaces/dbmodel";
import { ICounterModel } from "../interfaces";
import { injectable } from "inversify";
import { CounterSchema } from "../schema";

@injectable()
export abstract class ICounterAction extends DBModel<ICounterModel> {

    constructor() {
        super(CounterSchema, "counter", "counter");
    }
    
    abstract getNextSequence(entityName: string): Promise<number>;
}
