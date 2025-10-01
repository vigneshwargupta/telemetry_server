import { BookingModelAction } from './../api/booking/booking.model.action';
import { BookingService } from './../api/booking/booking.service';
import { HistoryService } from './../api/history/history.service';
import Container, { Service } from "typedi";
import { ASYNCCALL } from "../events/asyncCalls";
import { SlotsService, GeoLocationService } from "../api";
import { IWebSocketMessage } from "../interfaces/iwebsocket.message";
import { EVENTS } from "parking.domain/events/events";
import { IOCContainer } from "../ioc/ioc.config";
import { IWebSocketServer, ICache ,IUser} from "interfaces";
import { TYPES } from "../types/types";
import { LocationItem, BookingItem } from "parking.domain";
import { PointsItem } from "../item/pointsItem";

@Service()
export class AsyncNotifyService {

    private _slotService: SlotsService;
    private _geoLocationService: GeoLocationService;
    private _webSocketServer: IWebSocketServer;
    private _cache: ICache;
    private _slotCache: ICache;
    private _historyService : HistoryService;
    private _bookingModelAction : BookingModelAction;

    constructor(slotService: SlotsService, geoLocationService: GeoLocationService, historyService:HistoryService, 
    bookingModelAction:BookingModelAction) {
        this._webSocketServer = IOCContainer.get<IWebSocketServer>(TYPES.IWebSocketServer);
        this._cache = IOCContainer.get<ICache>(TYPES.ViewersCache);
        this._slotCache = IOCContainer.get<ICache>(TYPES.SlotsCache);
        this._slotService = slotService;
        this._geoLocationService = geoLocationService;
        this._historyService = historyService;
        this._bookingModelAction = bookingModelAction;
    }

    public async AsyncCall(data: any, token: any, asyncCall: ASYNCCALL): Promise<any> {
        return new Promise<any>((resolve, reject) => {
            
            if (asyncCall === ASYNCCALL.GetPartkingSlots) {
                this.GetParkingSlots(data, token);
            }
            if (asyncCall === ASYNCCALL.GetSpaceNames) {
                this.GetSpaceNames(data, token);
            }
            if (asyncCall === ASYNCCALL.SlotBooked) {
                //console.log('-----------------------------------slotbooked-----------------------------------0');
                this.NotifySlotBooked(data);
            }
            if (asyncCall === ASYNCCALL.SlotUnBooked) {
                this.NotifySlotUnBooked(data);
            }
            if (asyncCall === ASYNCCALL.SlotStatus) {
                this.NotifySlotStatus(data);
            }
            if(asyncCall === ASYNCCALL.GetOwnerSlots){
                this.GetOwnerSlots(data, token);
            }
            if(asyncCall === ASYNCCALL.GetBookingHistory){
                this.GetBookingHistory(data, token);
            }

            if(asyncCall === ASYNCCALL.AdvanceBookings){
                this.AdvanceBookings(data, token);
            }
            if(asyncCall === ASYNCCALL.ActivateBooking){
                this.ActivateBooking(data, token);
            }
            resolve();

            reject();
        });
    }

    private AdvanceBookings(data:any, token:any){
        if (data) 
            {
                let webSocketMessage: IWebSocketMessage = {
                    event: EVENTS.AdvanceBooking.toString(),
                    data: data,
                    token: token
                };
                //console.log(webSocketMessage)
                this._webSocketServer.sendMessage(webSocketMessage);

            }
    }

    private ActivateBooking(data:any, token:any){
        if (data) 
            {
                console.log(data);
                let webSocketMessage: IWebSocketMessage = {
                    event: EVENTS.ActivateBooking.toString(),
                    data: data,
                    token: token
                };
                //console.log(webSocketMessage)
                this._webSocketServer.sendMessage(webSocketMessage);

            }
    }
    
    private GetSpaceNames(data:LocationItem, token:any){
        this._geoLocationService.getGeolocation(data)
            .then(result => {
                this._slotService.getStreetParkingSlots(data)
                    .then(items => {                       // beacuse items is an array of spaces
                        items.forEach((item) =>{           // availble in that area
                            item.forEach(point =>{  
                                point.area = data.area;      
                            }); 
                        });       

                        if (items.length >= 1) {     //push start of each slot's locationItem into 
                            let spaceList:LocationItem[] = [];     // spacelist array
                            items.forEach((item:PointsItem[], index:number)=>{   // item is array of slots of a particular space.
                                spaceList.push({
                                    latitude:item[0].midPointLatitude,
                                    longitude:item[0].midPointLongitude,
                                    area:item[0].area,
                                    spaceIndex: index,
                                });
                            })
                            let webSocketMessage: IWebSocketMessage = {
                                event: "spaceNames",
                                data: spaceList,
                                token: token
                            };
                            // store the record who are looking for same area
                            // this._cache.storeData(token, result.area);
                            // this._cache.storeData(token, data.area);

                            // store all slots in cache for further processing
                            // this._slotCache.storeData(result.area, items);
                            // this._slotCache.storeData(data.area, items);
                            // console.log(spaceList);
                            this._webSocketServer.sendMessage(webSocketMessage);

                            // get the no. of viwers from store Data and notify to others
                            // let noOfViewers = this._cache.getValuesCount(data.area);
                            // this.NotifyViewersCount({ area: data.area, noOfViewers: noOfViewers - 1 });
                        }
                    });    

                        
                    
            });
        
    }

    private GetBookingHistory(data:any, token:any){
        this._historyService.getBookingById(data)
        .then((items)=>{
            console.log(items.length);
        if (items) 
            {
                let webSocketMessage: IWebSocketMessage = {
                    event: EVENTS.History.toString(),
                    data: items,
                    token: token
                };
                //console.log(webSocketMessage)
                this._webSocketServer.sendMessage(webSocketMessage);

            }
            
        });
    }
    //method to get owner slots if there is any
    private GetOwnerSlots(user: IUser, token:any){
        this._slotService.getOwnerSlots(user)
            .then((items)=>{
                if (items) 
                {
                    let webSocketMessage: IWebSocketMessage = {
                        event: EVENTS.DrawSlots.toString(),
                        data: items,
                        token: token
                    };

                    this._webSocketServer.sendMessage(webSocketMessage);

                }

            });
    }

    // Private methods
    private GetParkingSlots(data: LocationItem, token: any) {
        this._geoLocationService.getGeolocation(data)
            .then(result => {
                this._slotService.getStreetParkingSlots(data)
                    .then(items => {                       // beacuse items is an array of array
                        items.forEach((item) =>{
                            item.forEach(point =>{  
                                point.area = data.area;      
                            }); 
                        });       

                        this._slotService.getAvailabeParkingSlots(items)    // to get only available slots
                            .then((result)=>{
                                //console.log(result.length);
                                if (result) {
                                    let slots = [];
                                    if(data.spaceIndex)
                                    {
                                        slots.push(result[data.spaceIndex]);
                                    }
                                    else{
                                        slots.push(result[0]);
                                    }
                                    let webSocketMessage: IWebSocketMessage = {
                                        event: EVENTS.DrawSlots.toString(),
                                        data: slots,
                                        token: token
                                    };
                                    // store the record who are looking for same area
                                    // this._cache.storeData(token, result.area);
                                    this._cache.storeData(token, data.area);

                                    // store all slots in cache for further processing
                                    // this._slotCache.storeData(result.area, items);
                                    this._slotCache.storeData(data.area, items);

                                    this._webSocketServer.sendMessage(webSocketMessage);

                                    // get the no. of viwers from store Data and notify to others
                                    let noOfViewers = this._cache.getValuesCount(data.area);
                                    this.NotifyViewersCount({ area: data.area, noOfViewers: noOfViewers - 1 });
                                }
                        })
                    });    

                        
                    
            });
    }

    // notify viewers if any slot booked
    private NotifySlotBooked(data: any): void {
        if (data != null) {
            this._slotService.updateSlotBookedCache(data);               // Updates slotBookCache when a slot  is booked.
            setImmediate(() => {
                let keys = this._cache.getKeysByValue(data.area);
                // notify all users who are vieweing slots for same area
                keys.forEach(item => {
                    let webSocketMessage: IWebSocketMessage = {
                        event: EVENTS.SlotBooked.toString(),
                        data: data,
                        token: item
                    };

                    this._webSocketServer.sendMessage(webSocketMessage);
                });
            });
        }
    }

    // notify viewers if any slot unbooked
    private NotifySlotUnBooked(data: any): void {
        setImmediate(() => {          
            let keys = this._cache.getKeysByValue(data.area);

            // notify all users who are vieweing slots for same area
            keys.forEach(item => {
                let webSocketMessage: IWebSocketMessage = {
                    event: EVENTS.SlotUnBooked.toString(),
                    data: data,
                    token: item
                };

                this._webSocketServer.sendMessage(webSocketMessage);
            });

        });
    }

    // notify viewers if any slot unbooked
    // donot call Promise.All other wise in the parent method GetParkingSlots we have to use .then to call it
    private NotifyViewersCount(data: any): void {
        setImmediate(() => {
            let keys = this._cache.getKeysByValue(data.area);

            // notify all users who are vieweing slots for same area
            keys.forEach(item => {
                let webSocketMessage: IWebSocketMessage = {
                    event: EVENTS.ViewersCount.toString(),
                    data: data.noOfViewers,
                    token: item
                };

                this._webSocketServer.sendMessage(webSocketMessage);
            });
        });
    }

    
    // notify viewers if any slot unbooked
    private NotifySlotStatus(data: any): void {
        setImmediate(() => {
            let keys = this._cache.getKeysByValue(data.area);

            // notify all users who are vieweing slots for same area
            keys.forEach(item => {
                let webSocketMessage: IWebSocketMessage = {
                    event: EVENTS.UpdateSlot.toString(),
                    data: data,
                    token: item
                };

                this._webSocketServer.sendMessage(webSocketMessage);
            });

        });
    }

    

    
}
