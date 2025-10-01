
import { IBooking } from "../../interfaces";
import { injectable } from "inversify";
import { IBookingModelAction, ICounterAction } from "../../actions";
import { TYPES } from "../../types/types";
import { IOCContainer } from "../../ioc/ioc.config";
import { IHistoryModelAction } from "../../actions/ihistory.action";

@injectable()
export class HistoryModelAction extends IHistoryModelAction {

    private _counterAction: ICounterAction; 

    constructor() { 
        super();
        this._counterAction = IOCContainer.get<ICounterAction>(TYPES.CounterAction);
    }

  /**
   * 
   */
//   public async createBooking(booking: IBooking): Promise<number> {
//     booking.bookingId = await this._counterAction.getNextSequence("bookingId");
//     let actualResult = await this.getDBModel.create(booking)
//       .then(result => {
//         if (result) {
//             return booking.bookingId;
//         }
//       })
//       .catch(error => { 
//         let xtx = error;
//       return error;
//       });

//     return actualResult;
//   }

//   /***
//    * 
//    */
//   public async updateBooking(booking: IBooking): Promise<boolean> {
//     let actualResult = await this.getDBModel.findOneAndUpdate({bookingId: booking.bookingId}, {isActive: booking.isActive, timeToLeave: booking.timeToLeave })
//       .then(result => {
//         if (result) {
//             return true;
//         }
//       })
//       .catch(error => { 
//         let xtx = error;
//       return error;
//       });

//     return actualResult;
//   }

  /***
   * 
   */
  public async getAllBookingByUserId(userId: number): Promise<IBooking[]> {
    console.log(userId)
    let actualResult = await this.getDBModel.find({userId: userId}).sort({dateOfBooking:-1})
      .then(result => {
        console.log(result[0])
        if (result) {
          return result;
        }
      })
      .catch(error => { 
        let xtx = error;
      return error;
      });

    return actualResult;
  }
  
//   //to get already bookings of vehicle.
//   public async getBookingByVehicleNumber(vechileNumber:string, slotUnblockMinutes:number): Promise<IBooking[]> {
//     let currentTime = new Date();
//     return await this.getDBModel.find({vechileNumber:vechileNumber})
//     //.or([{isActive:true}, {timeOfBooing: {$gt: currentTime.setMinutes(currentTime.getMinutes()-slotUnblockMinutes)}}])
//     .then((result) => {
//       //console.log(result);
//       return result
//     })
//     .catch((error) => {
//       return error
//     });
//   }
}
