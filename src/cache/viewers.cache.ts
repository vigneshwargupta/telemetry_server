
import { ICache } from "interfaces";
import { injectable } from "inversify";

@injectable()
export class ViewersCache implements ICache {

    private _map: Map<string, string>;

    public constructor() {
        this._map = new Map<string, string>();
    }

    public deleteKey(key: any): void {
        this._map.delete(key);
    }

    public storeData(key: any, value: any): void {
        this._map.set(key, value);
    }

    public getData(key: any): any {
       return this._map.get(key);
    }

    public getValuesCount(val: any): number {
        let filterMap = new Map(
            [...this._map] // by using spread operator
            .filter(([k, v]) => v === val)
        );
        
        return filterMap.size;
    }

    public getKeysByValue(val: any): string[] {
        let filterMap = new Map(
            [...this._map] // by using spread operator
            .filter(([k, v]) => v === val)
        );
        
        return [...filterMap.keys()]; //  returns like ["1","2" ,"3"]
    }
}
