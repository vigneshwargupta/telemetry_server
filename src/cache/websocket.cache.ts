import * as NodeCache from "node-cache";
import { ICache } from "../interfaces";
import { injectable } from "inversify";

@injectable()
export class WebsocketCache implements ICache {

    private _nodeCache: NodeCache;

    public constructor() {
        this._nodeCache = new NodeCache({ useClones: false });
    }

    public storeData(key: any, value: any): void {
        this._nodeCache.set(key, value, function (err, success) {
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
