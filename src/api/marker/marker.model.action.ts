
import { IMarker, IUser } from "../../interfaces";
import { injectable } from "inversify";
import { IMarkerModelAction, ICounterAction } from "../../actions";
import { IOCContainer } from "../../ioc/ioc.config";
import { TYPES } from "../../types/types";


@injectable()
export class MarkerModelAction extends IMarkerModelAction {

  private _counterAction: ICounterAction;

  constructor() {
    super();
    this._counterAction = IOCContainer.get<ICounterAction>(TYPES.CounterAction);
  }

  /**
   * 
   */
  public async createMarker(marker: IMarker): Promise<number> {
    marker.markerId = await this._counterAction.getNextSequence("markerId");
    marker.parking[0].parkingId = await this._counterAction.getNextSequence("parkingId");

    /*marker.cityName = "Viman Nagar";
    marker.parking = [{ endPoint: [{ lat: 1333, lon: 453 }], startPoint: [{ lat: 555, lon: 666 }],evenOddRule: false, parkingId: 23 },
    { endPoint: [{ lat: 13, lon: 4 }], startPoint: [{ lat: 5.55, lon: 6.66 }], parkingId: 222 }];*/

    let actualResult = await this.getDBModel.create(marker)
      .then(result => {
        return result.markerId;
      })
      .catch(error => {
        let xtx = error;
        return error;
      });

    return actualResult;
  }

  /**
   *
   */
  public async getMarkerByLocationold(cityName: string): Promise<IMarker[]> {

    let actualResult = await this.getDBModel.find({ cityName: cityName })
      .then(result => {
        if (result && result.length > 0) {
          return result;
        } else {
          return null;
        }
      })
      .catch(error => error);

    return actualResult;
  }

  /**
  *
  */
  public async getMarkerByLocation(cityName: string): Promise<IMarker[]> {

    // user inner join to fect pricing details for parking
    let actualResult = await this.getDBModel.aggregate([
      { $match: { cityName: cityName } },
      {
        $lookup: {
          localField: "parking.parkingRuleId",
          from: "parkingrule",
          foreignField: "parkingRuleId",
          as: "pricingDetails"
        }
      }
    ]).then(result => {
      if (result) {
        return result;
      }
    })
      .catch(error => error);

    return actualResult;
  }

/**
 * need to check how in query we can filter the child records
 */
  public async getMarkerByOrgId(user: IUser): Promise<IMarker[]> {
    let actualResult = await this.getDBModel.find({orgId: user.orgId})
    .then(result => {
      if (result && result.length > 0) {
        return result.map(e => {
          let item: IMarker = {
            cityName: e.cityName,
            markerId: e.markerId,
            parkingOwner: e.parkingOwner,
            parkingType: e.parkingType
          };
          return item;
        });
      } else {
        return null;
      }
    })
    .catch(error => error);

  return actualResult;
  }

  /**
   *
   */
  public async getMarkerByLocationAndParkingType(areaName: string, parkingType: string): Promise<IMarker[]> {

    let actualResult = await this.getDBModel.find().and([{ cityName: areaName, "parking.parkingType": parkingType }])
      .then(result => {
        if (result && result.length > 0) {
          return result;
        } else {
          return null;
        }
      })
      .catch(error => error);

    return actualResult;
  }
}
