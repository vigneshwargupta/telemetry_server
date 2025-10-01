import { DBModel } from "../interfaces/dbmodel";
import { IMarker, IMarkerModel, IUser } from "../interfaces";
import { injectable } from "inversify";
import { MarkerSchema } from "../schema";

@injectable()
export abstract class IMarkerModelAction extends DBModel<IMarkerModel> {

    constructor() {
        super(MarkerSchema, "Marker", "marker");
    }
    
    abstract createMarker(marker: IMarker): Promise<number>;
    abstract getMarkerByLocation(value: string): Promise<IMarker[]>; 
    abstract getMarkerByOrgId(user: IUser): Promise<IMarker[]>; 
    abstract getMarkerByLocationAndParkingType(areaName: string, parkingType: string): Promise<IMarker[]>;
}
