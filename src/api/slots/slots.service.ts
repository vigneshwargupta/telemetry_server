import { LocationItem } from "parking.domain";
import { MarkerService } from "../marker/marker.service";
import { Service } from "typedi";
import { IOCContainer } from "../../ioc/ioc.config";
import { TYPES } from "../../types/types";
import { IHaversineFormula, ICache, IParking, IParkingRule, IUser ,IMarker} from "../../interfaces";
import { ParkingRulesService } from "../../api/parkingrules/parkingrules.service";
import { EvenOdd } from "parking.domain/constants";
import { PointsItem } from "../../item/pointsItem";
import { BookingItem } from "../../item/bookingItem";
import { ILocation } from "interfaces/marker/imarker";
import { MarkerModelAction } from "../marker/marker.model.action";
import { IMarkerModelAction } from "actions";

@Service()
export class SlotsService {

    private _haversineFormula: IHaversineFormula;
    private _parkingRulesService: ParkingRulesService;
    private _slotCache: ICache;
    private _slotBookCache : ICache;

    constructor(private markerService: MarkerService, parkingRulesService: ParkingRulesService) {
        this._haversineFormula = IOCContainer.get<IHaversineFormula>(TYPES.IHaversineFormula);
        this._slotCache = IOCContainer.get<ICache>(TYPES.SlotsCache);
        this._parkingRulesService = parkingRulesService;
        this._slotBookCache = IOCContainer.get<ICache>(TYPES.SlotsBookCache);
    }

    //#region: call parking rule service for every parking and use of Promise object with All
    public async getStreetParkingSlots_old(location: LocationItem): Promise<PointsItem[]> {

        let points = this._slotCache.getData(location.area);

        // it means data is present in cache.
        if (points && points.length > 0) {
            return points;
        }

        const result = await this.markerService.getMarkerByLocation(location);

        let promises = [];

        if (result) {

            result.parking.forEach(async element => {
                promises.push(new Promise<PointsItem[]>((resolve, reject) => {

                    let todayOddEvenSymbol: string;

                    if (element.evenOddRule) {
                        let date = new Date();
                        if (date.getDate() % 2 === 0) {
                            todayOddEvenSymbol = EvenOdd.Even;
                        } else {
                            todayOddEvenSymbol = EvenOdd.Odd;
                        }
                    }

                    if (element.evenOddRule && todayOddEvenSymbol && todayOddEvenSymbol === EvenOdd.Even) {
                        if (element.evenOddSymbol === EvenOdd.Odd) {
                            // skip the iteration if there is odd days
                            return;
                        }
                    } else if (element.evenOddRule && todayOddEvenSymbol && todayOddEvenSymbol === EvenOdd.Odd) {
                        if (element.evenOddSymbol === EvenOdd.Even) {
                            // skip the iteration if there is even days
                            return;
                        }
                    }
                    this._parkingRulesService.getRulesByParkingRuleId(element.parkingRuleId).then(rules => {

                        let point: PointsItem = {
                            startLatilude: element.startPoint[0].lat, endLatitude: element.endPoint[0].lat,
                            startLongitude: element.startPoint[0].lon, endLongitude: element.endPoint[0].lon, parkingWidth: element.slotWidth
                        };
                        this._haversineFormula.initialize(point);

                        let distanceBetweenPoints = this._haversineFormula.calculateDistance();
                        let totalSlots = Math.floor(distanceBetweenPoints / point.parkingWidth);

                        if (totalSlots > 0) {
                            let innerItems = new Array();

                            for (let index = 0; index < totalSlots; index++) {

                                let bearing = this._haversineFormula.calculateBearing(point.parkingWidth * index);

                                let parkingSlot: PointsItem;
                                if (index === 0) {
                                    parkingSlot = this._haversineFormula.calculateEndPoint(point.startLatilude, point.startLongitude, bearing);
                                } else {
                                    parkingSlot = this._haversineFormula.calculateEndPoint(innerItems[index - 1].endLatitude, innerItems[index - 1].endLongitude, bearing);
                                }

                                // populate parking number
                                parkingSlot.parkingCharge = rules[0].rules.parkingCharge;
                                parkingSlot.parkingHourCharges = rules[0].rules.parkingHourCharges;
                                parkingSlot.parkingRule = rules[0].rules.parkingRule;
                                parkingSlot.parkingSlotNumber = element.parkingNumberPrefix + (element.startsFrom + index);
                                parkingSlot.parkingNumber = element.parkingNumber;

                                innerItems.push(parkingSlot);
                            }
                            resolve(innerItems);
                        } else {
                            reject();
                        }
                    });

                }));
            });

        }


        return Promise.all(promises)
            .then(data => {
                return data;
            });
    }
    //#endregion

    public async getStreetParkingSlots(location: LocationItem): Promise<any> {

        let points = this._slotCache.getData(location.area);
        if (points && points.length > 0) {
            return points;
        } else {
            points = new Array();
        }

        const result = await this.markerService.getMarkerByLocation(location);

        return new Promise<PointsItem[]>((resolve, reject) => {

            if (result) {

                result.parking.forEach((element, ruleIndex) => {
                    ruleIndex = 0;

                    let todayOddEvenSymbol: string;

                    if (element.evenOddRule) {
                        let date = new Date();
                        if (date.getDate() % 2 === 0) {
                            todayOddEvenSymbol = EvenOdd.Even;
                        } else {
                            todayOddEvenSymbol = EvenOdd.Odd;
                        }
                    }

                    if (element.evenOddRule && todayOddEvenSymbol && todayOddEvenSymbol === EvenOdd.Even) {
                        if (element.evenOddSymbol === EvenOdd.Odd) {
                            // skip the iteration if there is odd days
                            return;
                        }
                    } else if (element.evenOddRule && todayOddEvenSymbol && todayOddEvenSymbol === EvenOdd.Odd) {
                        if (element.evenOddSymbol === EvenOdd.Even) {
                            // skip the iteration if there is even days
                            return;
                        }
                    }
                    let point: PointsItem = {
                        startLatilude: element.startPoint.lat, endLatitude: element.endPoint.lat,
                        startLongitude: element.startPoint.lon, endLongitude: element.endPoint.lon, parkingWidth: element.slotWidth
                    };
                    this._haversineFormula.initialize(point);

                    let distanceBetweenPoints = this._haversineFormula.calculateDistance();
                    let totalSlots = Math.floor(distanceBetweenPoints / point.parkingWidth);

                    if (totalSlots > 0) {
                        let innerItems = new Array();

                        for (let index = 0; index < totalSlots; index++) {

                            let bearing = this._haversineFormula.calculateBearing(point.parkingWidth * index);

                            let parkingSlot: PointsItem;
                            if (index === 0) {
                                parkingSlot = this._haversineFormula.calculateEndPoint(point.startLatilude, point.startLongitude, bearing);
                            } else {
                                bearing = this._haversineFormula.calculateBearingWithDimensions(innerItems[0].startLatilude, innerItems[index - 1].endLatitude,
                                    innerItems[0].startLongitude, innerItems[index - 1].endLongitude);
                                    //console.log(bearing);
                                parkingSlot = this._haversineFormula.calculateEndPoint(innerItems[index - 1].endLatitude, innerItems[index - 1].endLongitude, bearing);
                            }

                            // populate parking number
                            parkingSlot.parkingCharge = result.pricingDetails[ruleIndex].rule.parkingCharge;
                            parkingSlot.parkingHourCharges = result.pricingDetails[ruleIndex].rule.parkingHours;
                            parkingSlot.parkingRule = result.pricingDetails[ruleIndex].rule.parkingRule;
                            parkingSlot.parkingSlotNumber = element.parkingNumberPrefix + (element.startsFrom + index);
                            parkingSlot.parkingNumber = element.parkingNumber;
                            parkingSlot.parkingOwner = result.parkingOwner;
                            parkingSlot.parkingOwnerOrgId = result.orgId;

                            innerItems.push(parkingSlot);
                        }
                        points.push(innerItems);
                    }
                });
                resolve(points);
            } else {
                reject();

            }
        });
    }

    public async getMultiStoryParkingSlots(location: LocationItem): Promise<PointsItem[]> {

        const result = await this.markerService.getMarkerByLocation(location);

        let points = this._slotCache.getData(location.area);

        // it means data is present in cache.
        if (points && points.length > 0) {
            return points;
        } else {
            points = new Array();
        }

        return new Promise<PointsItem[]>((resolve, reject) => {

            if (result) {
                result.parking.forEach((element, ruleIndex) => {

                    let point: PointsItem = {
                        startLatilude: element.startPoint.lat, endLatitude: element.endPoint.lat,
                        startLongitude: element.startPoint.lon, endLongitude: element.endPoint.lon, parkingWidth: element.slotWidth
                    };

                    this._haversineFormula.initialize(point);

                    let noOfPillars = element.parkingTypeDefination.noOfPillars;
                    // distance between startpoint and endpoint
                    let totalDistance = this._haversineFormula.calculateDistance();

                    let initialBearing = this._haversineFormula.calculateBearing(totalDistance);

                    // calculate distance between each pillars
                    // why noOfPillars + 2: pillar are between the startpoint and endpoint. To find accurate distance SP and EP also
                    // consider as Pillars.
                    noOfPillars = noOfPillars + 2;
                    let distanceBetweenPillars = Math.floor(totalDistance / noOfPillars);

                    let newPoint: PointsItem = {
                        startLatilude: element.startPoint.lat, endLatitude: element.parkingTypeDefination.pillarLocations[0].lat,
                        startLongitude: element.startPoint.lon, endLongitude: element.parkingTypeDefination.pillarLocations[0].lon, parkingWidth: element.slotWidth
                    };
                    // first calculate the parking slots between StartPoint and First pillar.
                    // Pillar data will always save in the form of indexing and that is pillar no.
                    // this.CalculateParkingSlotsBetweenPoints(newPoint, element.slotWidth).forEach(e => points.push(e));

                    // Now calculate the parking between pillars. 
                    // if there are three pillar then only 2 parking zones are available
                    let noOfSlotsBetweenPillars = Math.floor(distanceBetweenPillars / element.slotWidth);

                    // actual pillar distance is no. of slots between the pillar * slotwidth + pillarwidth
                    let pillarDistance = (noOfSlotsBetweenPillars * element.slotWidth) + element.parkingTypeDefination.pillarWidth;
                    // find the first pillar location
                    let pillarLocation = this._haversineFormula.calculateEndPoint(element.startPoint.lat, element.startPoint.lon, initialBearing, pillarDistance);
                   
                    for (let index = 0; index < noOfPillars; index++) {
                        let startPointLatitude = element.startPoint.lat;
                        let startPointLongitude = element.startPoint.lon;

                       
                        if (index > 0 ) {
                            // find the next pillar location and the startpoint is the previous pillar endpoint.
                            pillarLocation = this._haversineFormula.calculateEndPoint(pillarLocation.endLatitude, pillarLocation.endLongitude, initialBearing, pillarDistance);
                            startPointLatitude = pillarLocation.endLatitude;
                            startPointLongitude = pillarLocation.endLongitude;
                        }

                        let innerItems = new Array();
                        // pillar distance is no. of slot between pillars multiply with slot width and plus with pillar width /2 because
                        // of center location
                        for (let zone = 0; zone < noOfSlotsBetweenPillars; zone++) {

                            let parkingSlot: PointsItem;
                            if (zone === 0) {
                                parkingSlot = this._haversineFormula.calculateEndPoint(startPointLatitude, startPointLongitude, initialBearing, element.slotWidth);
                            } else {
                                initialBearing = this._haversineFormula.calculateBearingWithDimensions(innerItems[zone - 1].endLatitude, element.endPoint.lat,
                                    innerItems[zone - 1].endLongitude, element.endPoint.lon);
                                    //console.log(initialBearing);
                                parkingSlot = this._haversineFormula.calculateEndPoint(innerItems[zone - 1].endLatitude, innerItems[zone - 1].endLongitude, initialBearing, element.slotWidth);
                            }

                             // populate parking number
                             parkingSlot.parkingCharge = result.pricingDetails[ruleIndex].rule.parkingCharge;
                             parkingSlot.parkingHourCharges = result.pricingDetails[ruleIndex].rule.parkingHours;
                             parkingSlot.parkingRule = result.pricingDetails[ruleIndex].rule.parkingRule;
                             parkingSlot.parkingSlotNumber = element.parkingNumberPrefix + (element.startsFrom + index);
                             parkingSlot.parkingNumber = element.parkingNumber;
                             parkingSlot.parkingOwner = result.parkingOwner;
                             parkingSlot.parkingOwnerOrgId = result.orgId;
                            
                            // calculate slots between the pillars start from initial endpoint
                            innerItems.push(parkingSlot);
                        }

                        points.push(innerItems);
                    }

                    // now calculate the slot of actual endpoint and last pillar.
                    //  newPoint.startLatilude = points[points.length - 1].startLatilude;
                    // newPoint.startLongitude = points[points.length - 1].startLongitude;
                    // newPoint.endLatitude = element.endPoint.lat;
                    // newPoint.endLongitude = element.endPoint.lon;

                    // this.CalculateParkingSlotsBetweenPoints(newPoint, element.slotWidth).forEach(e => points.push(e));

                    // calculte the parking charges for each slots
                    /* points.forEach((item, index) => {
                        this.CalculateParkingCharges(item, result.pricingDetails[0]);
                        item.parkingSlotNumber = element.parkingNumberPrefix + (element.startsFrom + index);
                    });*/ 
                });

                resolve(points);
            } else {
                reject();
            }
        });
    }

    private CalculateParkingSlotsBetweenPoints(point: PointsItem, slotWidth: number): PointsItem[] {
        let innerItems = new Array();

        this._haversineFormula.initialize(point);

        // distance between startpoint and endpoint
        let totalDistance = this._haversineFormula.calculateDistance();

        let totalSlots = Math.floor(totalDistance / slotWidth);

        if (totalSlots > 0) {

            for (let index = 0; index < totalSlots; index++) {

                let bearing = this._haversineFormula.calculateBearing(point.parkingWidth * index);

                let parkingSlot: PointsItem;
                if (index === 0) {
                    parkingSlot = this._haversineFormula.calculateEndPoint(point.startLatilude, point.startLongitude, bearing);
                } else {
                    parkingSlot = this._haversineFormula.calculateEndPoint(innerItems[index - 1].endLatitude, innerItems[index - 1].endLongitude, bearing);
                }

                innerItems.push(parkingSlot);
            }
        }
        return innerItems;
    }

    private CalculateParkingCharges(pointItem: PointsItem, parkingRule: IParkingRule) {
        pointItem.parkingCharge = parkingRule.rule.parkingCharge;
        pointItem.parkingHourCharges = parkingRule.rule.parkingHours;
        pointItem.parkingRule = parkingRule.rule.parkingRule;
    }
    //calulate availabe slots PointsItem[]
    public async getAvailabeParkingSlots(allParkingSlots: any): Promise<any>{
        let availabeSlots = [];
        allParkingSlots.forEach((result)=>{                  //becuse allParkingSlots is an array of arrays result is array of slots
            let availabeSlot = [];
            result.forEach((slot:PointsItem)=>{
                let key = this.genrateKeySlotBookCache(slot.parkingOwnerOrgId, slot.area, slot.parkingNumber, slot.parkingSlotNumber);
                if(!this._slotBookCache.getData(key)){  
                    //console.log(`slot not  booked with key ${key}`)                             //if this slot is not already booked then push into available slots.
                    availabeSlot.push(slot);
                }
                else{
                    //console.log(`slot booked with key ${key}`)                             
                }
            });
           availabeSlots.push(availabeSlot); 
        });
        return availabeSlots;
        
        
    }

    //update slot book cache upon new slot booked
    public updateSlotBookedCache(bookingItem: BookingItem):void
    {
        let key = this.genrateKeySlotBookCache(bookingItem.parkingOwnerOrgId, bookingItem.area, bookingItem.parkingNumber, bookingItem.parkingSlotNumber);
        this._slotBookCache.storeData(key, {
            timeOfBooking: bookingItem.timeOfBooing,
            dateOfBooking: bookingItem.dateOfBooking ,
            isActive: bookingItem.isActive,
            vehicleNumber: bookingItem.vehicleNumber,
            userId: bookingItem.userId
        });
        //console.log(this._slotBookCache.getData(key));
        //console.log('----------------------------key is -----------------',key);
    } 

    // update slot book cache upon slot getting unbooked
    public async updateSlotUnBookedCache(bookingItem: BookingItem):Promise<any>
    {
        let key = this.genrateKeySlotBookCache(bookingItem.parkingOwnerOrgId, bookingItem.area, bookingItem.parkingNumber, bookingItem.parkingSlotNumber);
        this._slotBookCache.deleteKey(key);
    } 

    private genrateKeySlotBookCache(parkingOwnerOrgId:number, parkingArea:string, parkingNumber:string, parkingSlotNumber:string):string
    {
        return parkingOwnerOrgId + parkingArea + parkingNumber + parkingSlotNumber;
    }

    public async getOwnerSlots(user: IUser, parkingType:string="SP"):Promise<PointsItem[]>
    {
        const allResult = await this.markerService.getMarkerByOrgId(user);
        let points = new Array();
        
        return new Promise<PointsItem[]>((resolve, reject)=>{
            
            allResult.forEach((result)=>{
                if(result.parkingType === "SP")                                    //copied from above street parking
                {
                    result.parking.forEach((element, ruleIndex) => {

                        let point: PointsItem = {
                            startLatilude: element.startPoint.lat, endLatitude: element.endPoint.lat,
                            startLongitude: element.startPoint.lon, endLongitude: element.endPoint.lon, parkingWidth: element.slotWidth
                        };
                        this._haversineFormula.initialize(point);
    
                        let distanceBetweenPoints = this._haversineFormula.calculateDistance();
                        let totalSlots = Math.floor(distanceBetweenPoints / point.parkingWidth);
    
                        if (totalSlots > 0) {
                            let innerItems = new Array();
    
                            for (let index = 0; index < totalSlots; index++) {
    
                                let parkingSlot: PointsItem;

                                // populate parking number
                                parkingSlot.parkingCharge = result.pricingDetails[ruleIndex].rule.parkingCharge;
                                parkingSlot.parkingHourCharges = result.pricingDetails[ruleIndex].rule.parkingHours;
                                parkingSlot.parkingRule = result.pricingDetails[ruleIndex].rule.parkingRule;
                                parkingSlot.parkingSlotNumber = element.parkingNumberPrefix + (element.startsFrom + index);
                                parkingSlot.parkingNumber = element.parkingNumber;
                                parkingSlot.parkingOwner = result.parkingOwner;
                                parkingSlot.parkingOwnerOrgId = result.orgId;
    
                                innerItems.push(parkingSlot);
                            }
                            points.push(innerItems);
                        }
                    });
                }
                else if(result.parkingType ==="MSP")                               //copied from above multiple story parking
                {

                }
            });

            resolve(points);
        }) 

    }

    
    
}
