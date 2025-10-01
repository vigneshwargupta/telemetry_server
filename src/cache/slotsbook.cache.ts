import * as NodeCache from "node-cache";
import { ICache } from "../interfaces";
import { injectable } from "inversify";
import "../helpers/extend";

@injectable()
export class SlotsBookCache implements ICache {

    private _nodeCache: NodeCache;

    public constructor() {
        // store data for 600s 
        this._nodeCache = new NodeCache({ useClones: false, checkperiod:  process.env.SLOT_CACHE_TIMER.toNumber() });
    }

    public storeData(key: any, value: any): void {
        this._nodeCache.set(key, value, function (err, success) {
            //console.log('stored------------------------------------------------------------', success)
            if (!err && success) {
                //console.log(success);
            }
        });
    }

    public getData(key: any): any {
       return this._nodeCache.get(key, function (err, value) {
            if (!err) {
                if (value === undefined) {
                    // key not found
                    return false;
                } else {
                    //console.log(value);
                    return value;
                }
            }
        });
    }

    public deleteKey(key: any): void {
        this._nodeCache.del(key);
    }

    public getValuesCount(val: any): number {
        throw new Error("Method not implemented.");
    }

    public getKeysByValue(val: any): string[] {
        throw new Error("Method not implemented.");
    }
}
