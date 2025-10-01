import { Service, Container, Inject } from "typedi";
import { DeleteResult } from "typeorm";
import { Logger, LoggerService } from "../../logger/logger.service";
import { JWTService } from "../auth/jwt.service";
import { UserItem } from "parking.domain";
import { TYPES } from "../../types/types";
import { IUser } from "../../interfaces";
import { IUserModelAction } from "../../actions/usermodel.actions";
import { IOCContainer } from "../../ioc/ioc.config";

@Service()
export class UserService {

  private _userModelActions: IUserModelAction;
  private _jwtService: JWTService;

  constructor(
    @Logger(__filename) private logger: LoggerService) {
  
        this._jwtService = Container.get(JWTService);
        this._userModelActions = IOCContainer.get<IUserModelAction>(TYPES.UserModelAction);
     }

  /**
   * Returns users from database
   */
  public async findAll(page: number = 0): Promise<UserItem[]> {
    let toSkip: number = page * 100;
    if (page === 1) {
      toSkip = 0;
    }

    let userItems: Array<UserItem> = new Array<UserItem>();

     /*let users = await this.userRepository.find()
      .then(results => {
        results.forEach(item => {
          let userItem: UserItem = {
            name: item.name,
            email: item.email,
            id: item.id,
            createdAt: item.createdAt,
            isActive: item.isActive,
            vehicleNumber: item.vehicleNumber,
            password: " "
          };
          userItems.push(userItem);
        }); 

        return userItems;
      })
      .catch(error => error);
    return users;*/
     return null;
  }


  /**
   * Creates a new user
   */
  public async createUser(userReq: UserItem): Promise<UserItem> {
     let user: IUser = {
        name: userReq.name,
        password: userReq.password,
        email: userReq.email,
        vehicles: userReq.vehicleNumber,
     };
     

    let userInstance = await this._userModelActions.createUser(user);  
    this.logger.info(`User ${userInstance.email}(ID: ${userInstance.userId}) was created`);
    userReq.email = userInstance.email;
    return userReq;
  }

  /**
   * Checks user credentials and validates him
   */
  public async loginUser(userReq: UserItem): Promise<UserItem | boolean> {

    let user: IUser = {
      email: userReq.email,
      password: userReq.password
   };

     user = await this._userModelActions.validateUser(user);
    if (user.isActive === "Y") {
      await this._userModelActions.updateLastLogin(user.userId);
      
      // update token in repository
     const jwtToken = await this._jwtService.createJWT(user);

      // return user data with token
     userReq.token = jwtToken;
     userReq.orgId = user.userId;
     userReq.userTypes = user.userTypes;

      return userReq;
    } else {
      // wrong password mate
      return false;
    }
  }

  /**
   * Deletes user from database given ID
   */
  public async deleteUserByID(id: number): Promise<DeleteResult> {
    /*const deleteResult = await this.userRepository.delete(id);
    return deleteResult;*/
    return null;
  }

  /**
   * Check if user exists with email
   */
  public async getUserByID(userId: number): Promise<UserItem> {
    let user = await this._userModelActions.getUserById(userId);
    return this.convertToItem(user);
  }


  /**
   * Check if user exists with email
   */
  public async getUserByEmail(email: string): Promise<UserItem> {
    let user = await this._userModelActions.getUserByEmail(email);
    return this.convertToItem(user);
  }


  /**
   * Check if user exists with ID
   */
  public async userExistsByID(id: number): Promise<boolean> {
    /*const exists = await this.userRepository.count({ id: id });
    return exists > 0;*/
    return true;
  }

  /**
   * Check if user exists with ID
   */
  public async userExistsByEmail(email: string): Promise<Boolean> {
    let user = await this._userModelActions.getUserByEmail(email);
    if (user) {
      return true;
    } else {
      return false;
    }
  }

  private convertToItem(user: IUser): UserItem {
    let userModel: UserItem = {
      id: user.userId,
      email: user.email,
      name: user.email,
      isActive: (user.isActive) ? user.isActive === "Y": false,
      vehicleNumber: user.vehicles,
    };

    return userModel;
  }
}
