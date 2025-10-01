import { Service } from "typedi";
import { Action, UnauthorizedError, ForbiddenError } from "routing-controllers";
import { LoggerService, Logger } from "../logger/logger.service";
import { IJwtModelAction } from "../actions";
import { TYPES } from "../types/types";
import { IOCContainer } from "../ioc/ioc.config";
import { UserService } from "../api";
import { UserItem } from "parking.domain";

@Service()
export class CurrentUserChecker {

  private _jwtModelAction: IJwtModelAction;
  constructor(
    @Logger(__filename) private logger: LoggerService, private userService: UserService) { 
      this._jwtModelAction = IOCContainer.get<IJwtModelAction>(TYPES.JwtModelAction);
    }

  /**
  * Returns user from token
  * @param action - Action object from routing controllers
  * @returns User object
  */
  public getCurrentUserFromToken = async (action: Action): Promise<UserItem> => {
    const request: Request = action.request;
    let token: string = request.headers["authorization"].split(" ")[1];
    if (token == null) {
      throw new UnauthorizedError("Authorization required");
    }
    // if token was refreshed let's use the new token instead of the original one in the header request
    if (request["token"]) {
      token = request["token"];
    }
    // get token object with user data
      const tokenDataWithUser = this._jwtModelAction.getTokenWithUser(token).then (result => {
      if (result) {
        return this.userService.getUserByEmail(result.email);
      }
    });
    if (!tokenDataWithUser) {
      throw new ForbiddenError("Can not find user associated with token");
    }
    return  tokenDataWithUser; // tokenDataWithUser.user;
  }
}
