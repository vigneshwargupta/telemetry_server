import { HistoryModelAction } from './history.model.action';
import { IHistoryModelAction } from 'actions/ihistory.action';
import { BookingItem } from 'parking.domain';
import { Service } from "typedi";
import { Logger, LoggerService } from "../../logger/logger.service";
import { IBookingModelAction } from "../../actions";
import { TYPES } from "../../types/types";
import { IOCContainer } from "../../ioc/ioc.config";
import { IBooking, IUser } from "../../interfaces";
import { all } from "async";

@Service()
export class HistoryService {

  private _historyModelAction: IHistoryModelAction;
  constructor(@Logger(__filename) private logger: LoggerService) {
    this._historyModelAction = IOCContainer.get<IHistoryModelAction>(TYPES.IHistoryModelAction);
  }

  public async getBookingById(user:IUser):Promise<BookingItem[]>{
    let bookingItem: BookingItem[] = [];
    await this._historyModelAction.getAllBookingByUserId(user.userId)
    .then((ibookings)=>{
        ibookings.forEach((ibooking)=>{
          // console.log(ibooking.dateOfBooking, ibooking.timeOfBooing)
            bookingItem.push(ibooking as BookingItem); 
        })
    });
    return bookingItem;
  }
}