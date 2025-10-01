import { IParkingRule } from "../parkingrules/iparkingrules";

export interface IMarker {
    markerId?: number;
    cityName?: string;
    parkingOwner?: string;
    orgId?: number;
    parkingType?: string; // street parking/ multistory parking open parking
    parking?: IParking[];
    pricingDetails?: IParkingRule[];
  }


export interface IParking {
    parkingId: number;
    parkingRuleId?: number;
    parkingTypeDefination?: IParkingTypeDefination;
    vehicleType?: string; // 2 or 4 wheeler
    evenOddRule?: boolean;
    parkingMethod?: string; // parallel / perprndicular
    startPoint: ILocation;
    endPoint: ILocation; 
    parkingNumber?: string;
    parkingNumberPrefix?: string;
    startsFrom?: number;
    evenOddSymbol?: string; // E for even days O for odd days
    slotWidth?: number;
}
  
  export interface ILocation {
    lat: number;
    lon: number;
  }

  export interface IParkingTypeDefination {
    type: string;
    noOfPillars: number;
    noOfFloors: number;
    pillarWidth: number;
    pillarLocations: ILocation[]; // please arrannge in sequence way
  }
