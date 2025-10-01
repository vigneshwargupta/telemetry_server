import { PointsItem } from "parking.domain";

export interface IHaversineFormula {
    calculateBearing(distance: number): number;
    calculateBearingWithDimensions(lat1: number, lat2: number, lng1: number, lng2: number): number ;
    calculateEndPoint(φ1: number, λ1: number, bearing: number, distance?: number): PointsItem;
    calculateDistance(): number;
    initialize(points: PointsItem): void;
}
