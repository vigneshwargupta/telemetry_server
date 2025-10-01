import { ILocation } from "../../interfaces/marker/imarker";

export interface ICongestionRoad {
    roadLocation?: ILocation;
    charge?: number;
    startTime?: number;
    forLong?: number;
    excemptions?: string[];
    area: string;
    city: string;
}
