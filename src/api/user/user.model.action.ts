
import { IUser } from "../../interfaces";
import { injectable } from "inversify";
import { IUserModelAction, ICounterAction } from "../../actions";
import { IOCContainer } from "../../ioc/ioc.config";
import { TYPES } from "../../types/types";


@injectable()
export class UserModelAction extends IUserModelAction {

    private _counterAction: ICounterAction; 

    constructor() { 
        super();
        this._counterAction = IOCContainer.get<ICounterAction>(TYPES.CounterAction);
    }

  /**
   * 
   */
  public async createUser(user: IUser): Promise<IUser> {
    user.userId = await this._counterAction.getNextSequence("userId");

    let actualResult = await this.getDBModel.create(user)
      .then(result => {
        return result;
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
  public async validateUser(user: IUser): Promise<IUser> {

    let actualResult = await this.getDBModel.find().and([{email: user.email}, {password: user.password}])
      .then(result => {
        if (result && result.length > 0) {
          return result[0];
        } else {
          return false;
        }
      })
      .catch(error =>  error );

    return actualResult;
  }

  /**
   * 
   */
  public async updateLastLogin(userId: number): Promise<IUser> {

    let actualResult = await this.getDBModel.findOneAndUpdate({userId: userId}, { lastLogin: new Date()})
    .then(result => result)
    .catch(error =>  error );

     return actualResult;
  }


  /**
   * 
   */
  public async getUserById(userId: number): Promise<IUser> {

    let actualResult = await this.getDBModel.findOne({userId: userId})
    .then(result => { 
      if (result) {
        return  {
          objectId: result._id,
          userId: result.userId,
        };
      }
     })
    .catch(error =>  error );

     return actualResult;
  }

  
  /**
   * 
   */
  public async getUserByEmail(email: string): Promise<IUser> {

    let actualResult = await this.getDBModel.findOne({email: email})
    .then(result => { if( result) {return true;} else {return false;} })
    .catch(error =>  error );

     return actualResult;
  }


  public async validateVehicleNumber(bookingType: "self" | "others",  vehicleNumber: string, vehicleType: string): Promise<boolean> {
   if (bookingType === "others") {
     let actualResult = await this.getDBModel.find().and([{"vehicles.vehicleNumber": vehicleNumber}, {"vehicles.vehicleType": vehicleType}]).then(result => {
       if (result) {
         return true;
       } else { return false;}
     });
      return actualResult;
   } else {
     return true;
   }
  }
}
