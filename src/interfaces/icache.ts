export interface ICache {
    storeData(key: any, value: any): void;
    getData(key: any): any;
    getValuesCount(val: any): number;
    deleteKey(key): void;
    getKeysByValue(val: any): string[];
}
