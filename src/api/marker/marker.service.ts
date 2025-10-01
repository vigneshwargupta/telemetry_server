import { Service } from "typedi";
import { LocationItem, MarkerItem } from "parking.domain";
import { IMarkerModelAction } from "../../actions";
import { IOCContainer } from "../../ioc/ioc.config";
import { TYPES } from "../../types/types";
import { IMarker, IUser } from "../../interfaces";
import { ParkingTypes } from "parking.domain/constants";

@Service()
export class MarkerService {

    private _markerModelActions: IMarkerModelAction;

    constructor() {
        this._markerModelActions = IOCContainer.get<IMarkerModelAction>(TYPES.MarkerModelAction);
    }

    public async createMarker(markerReq: MarkerItem, user: IUser): Promise<number> {
        // create marker
        let data: IMarker = {
            cityName: markerReq.cityName,
            orgId: user.orgId,
            parkingOwner: markerReq.parkingOwner,
            parkingType: markerReq.parkingType,
            parking: [{
                startPoint: {
                    lat: markerReq.parking.startPoint.lat,
                    lon: markerReq.parking.startPoint.lon
                },
                endPoint: {
                    lat: markerReq.parking.endPoint.lat,
                    lon: markerReq.parking.endPoint.lon
                },
                evenOddRule: markerReq.parking.evenOddRule,
                evenOddSymbol: "E",
                parkingId: 0,
                parkingMethod: markerReq.parking.parkingMethod,
                parkingNumber: markerReq.parking.parkingNumber,
                parkingNumberPrefix: markerReq.parking.parkingNumberPrefix,
                parkingRuleId: markerReq.parking.parkingRuleId,
                slotWidth: markerReq.parking.slotWidth,
                startsFrom: markerReq.parking.startsFrom.toNumber(),
                vehicleType: markerReq.parking.vehicleType,
                
            }]
        };
        if (markerReq.parking.parkingTypeDefination) {
            data.parking[0].parkingTypeDefination = {
                noOfFloors: markerReq.parking.parkingTypeDefination.noOfFloors,
                noOfPillars: markerReq.parking.parkingTypeDefination.noOfPillars,
                pillarLocations: markerReq.parking.parkingTypeDefination.pillarLocations,
                pillarWidth: markerReq.parking.parkingTypeDefination.pillarWidth,
                type: ""
            };
        }
        const newMarker: number = await this._markerModelActions.createMarker(data);
        // return newMarker;
        return newMarker;
    }

    public async getMarkerByLocation(location: LocationItem): Promise<IMarker> {
        // tslint:disable-next-line:max-line-length
        const data = await this._markerModelActions.getMarkerByLocation(location.area);
        //console.log(data);
        return data[0];
    }


    public async getMarkerByOrgId(user: IUser): Promise<IMarker[]> {
        // tslint:disable-next-line:max-line-length
        const data = await this._markerModelActions.getMarkerByOrgId(user);

        return data;
    }


    /**
     * 
     * 
     */
    public async getMultistoryParking(location: LocationItem): Promise<IMarker> {
        // tslint:disable-next-line:max-line-length
        const data = await this._markerModelActions.getMarkerByLocationAndParkingType(location.area, ParkingTypes.MultiStoryParking);

        return data[0];
    }
}
