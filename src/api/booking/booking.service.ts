import { Service } from "typedi";
import { Logger, LoggerService } from "../../logger/logger.service";
import { BookingItem, UserItem } from "parking.domain";
import { IBookingModelAction, IUserModelAction } from "../../actions";
import { TYPES } from "../../types/types";
import { IOCContainer } from "../../ioc/ioc.config";
import { IBooking, IUser } from "../../interfaces";
import { PaytmService } from "../../api/paymentgateway/paytm.service";
import { all } from "async";

@Service()
export class BookingService {

  private _bookingModelAction: IBookingModelAction;
  private _userModelAction: IUserModelAction;
  constructor(
    @Logger(__filename) private logger: LoggerService, private paytmService: PaytmService) {
    this._bookingModelAction = IOCContainer.get<IBookingModelAction>(TYPES.BookingModelAction);
    this._userModelAction = IOCContainer.get<IUserModelAction>(TYPES.UserModelAction);
  }


  /**
   * Creates a new user
   */
  public async createBooking(bookingItem: BookingItem, user: IUser): Promise<BookingItem> {
    // create booking
    let time = new Date();
    bookingItem.timeOfBooing = time;


    if (bookingItem.bookingFor === "others") {
      let isExists = await this._userModelAction.validateVehicleNumber(bookingItem.bookingFor, bookingItem.vehicleNumber, "");
      if (!isExists) {
        return bookingItem;
      }
    }
    //this.checkBookingByVehicleNumber(bookingItem);                //check if booking is allowed due to previous booking. 

    let booking: IBooking = {
      area: bookingItem.area,
      isActive: bookingItem.isActive,
      latitude: bookingItem.latitude,
      longitude: bookingItem.longitude,
      parkingSlotNumber: bookingItem.parkingSlotNumber,
      timeOfBooing: new Date(bookingItem.timeOfBooing),
      vehicleNumber: bookingItem.vehicleNumber,
      userId: bookingItem.userId,
      bookingFor: bookingItem.bookingFor,
      bookingHours: bookingItem.bookingHours,
      bookingType: bookingItem.bookingType,
      dateOfBooking: bookingItem.dateOfBooking,
      orderDetail: { amount: bookingItem.orderDetail.amount, isPaid: bookingItem.orderDetail.isPaid },
      parkingOwnerOrgId: bookingItem.parkingOwnerOrgId,
      payLater: bookingItem.payLater,
      parkingNumber: bookingItem.parkingNumber,
      clientTime: bookingItem.timeOfBooing.toString(),
      timezoneOffset: time.getTimezoneOffset(),
      
      //dateBookedFor:bookingItem.dateBookedFor,
      //timeToStartAt:bookingItem.timeToStartAt,

      isAdvance: bookingItem.isAdvance,
    };


    // booking.timeToLeave = booking.timeOfBooing. + booking.timeToLeave;

    // prefix+Date+Time+UniqueNumber;
    return await this._bookingModelAction.createBooking(booking).then((result) => {
      bookingItem.bookingId = result;

      // booking.bookingId = // require some good logic to create random number bot not use Math.random. Require some number which is readable like 
      // for dummy  
      bookingItem.orderDetail.orderId = result;

      return this.paytmService.createChecsum(bookingItem.orderDetail).then(checkSum => {
        bookingItem.orderDetail.checksum = checkSum;
        return bookingItem;
      });

    });
  }

  /**
   * return all pending bookings
   */

  public async getAdvanceBookings(userItem: UserItem): Promise<BookingItem[]> {
    let result = await this._bookingModelAction.getAdvanceBookings(userItem)
      .then((result) => {
        // console.log(result);
        return result;
      })
    // console.log(result);
    return result as BookingItem[];// need to propery convert into BookingItem
  }

  /**
   * return booking after activating bookings
   */  public async activateBooking(bookingItem: BookingItem): Promise<BookingItem> {
    let result = await this._bookingModelAction.activateBooking(bookingItem)
      .then((result) => {
        // console.log(result);
        return result;
      });
    // console.log(result);
    return result as BookingItem;// need to propery convert into BookingItem
  }

  public async updateBookingToUnPark(bookingItem: BookingItem): Promise<boolean> {
    // create booking

    let time = new Date();

    let booking: IBooking = {
      bookingId: bookingItem.bookingId,
      isActive: bookingItem.isActive,
      timeToLeave: time.toUTCString(),
    };
    // booking.updatedAt = new Date(). // need to check how to handle the date time in db

    const bookingInstance = await this._bookingModelAction.updateBooking(booking);

    return bookingInstance;
  }


  /**
   * Check if user exists with email
   */
  public async getBookingByEmail(userId: number): Promise<BookingItem[]> {
    let bookingItems: Array<BookingItem> = new Array<BookingItem>();

    return await this._bookingModelAction.getBookingByUserId(userId).then(results => {
      results.forEach(item => {
        let bookingItem: BookingItem = {
          area: item.area,
          latitude: item.latitude,
          longitude: item.longitude,
          bookingId: item.bookingId, // item.bookingId, // need to check the proper type
          isActive: item.isActive,
          vehicleNumber: item.vehicleNumber,
          timeOfBooing: item.timeOfBooing,
          id: item.userId,
          parkingSlotNumber: item.parkingSlotNumber
        };
        bookingItems.push(bookingItem);
      });

      return bookingItems;
    })
      .catch(error => error);
  }

  //check booking already exist for same time.
  private async checkBookingByVehicleNumber(bookingItem: BookingItem): Promise<boolean> {

    let timeOfNewBooking = new Date(bookingItem.timeOfBooing);     //IST
    let timeOfDepartureNewBooking = new Date(timeOfNewBooking);              //IST
    timeOfDepartureNewBooking.setHours(timeOfDepartureNewBooking.getHours() + parseInt(bookingItem.bookingHours));
    //Debug console.log('time of booking'+timeOfBooking);
    //Debug console.log('time of departure'+timeOfDeparture);
    let alreadyBooking = this._bookingModelAction.getBookingByVehicleNumber(bookingItem.vehicleNumber, 10)
      .then((result) => {
        let allowed: boolean = true;
        result.forEach((previousBooking) => {               //?? break not working
          let timeOfPreviousBooking = new Date(previousBooking.timeOfBooing);
          let timeOfDeparturePreviousBooking = new Date(timeOfPreviousBooking);
          timeOfDeparturePreviousBooking.setHours(timeOfPreviousBooking.getHours() + parseInt((previousBooking.bookingHours)));
          if (previousBooking.isActive) {
            if (timeOfNewBooking <= timeOfDeparturePreviousBooking)     //newbooking start time must be greater the active end time.
              allowed = false;
          }
          else if (timeOfNewBooking > timeOfPreviousBooking) {            //later booking
            if (timeOfNewBooking <= timeOfDeparturePreviousBooking)
              allowed = false;
          }
          else if (timeOfNewBooking < timeOfPreviousBooking) {             //before booking
            if (timeOfDepartureNewBooking >= timeOfPreviousBooking)
              allowed = false;
          }

        });
        return allowed;
      })
      .catch(error => error);
    return alreadyBooking;
  }

}

