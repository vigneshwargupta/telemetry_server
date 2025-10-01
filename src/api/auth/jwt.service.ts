import { Service } from "typedi";
import { UnauthorizedError } from "routing-controllers";
import { LoggerService, Logger } from "../../logger/logger.service";
import * as jwt from "jsonwebtoken";
import * as httpContext from "express-http-context";
import { IUser, IJwt } from "../../interfaces";
import { IJwtModelAction } from "../../actions";
import { IOCContainer } from "../../ioc/ioc.config";
import { TYPES } from "../../types/types";

@Service()
export class JWTService {

  private readonly _key: any;
  private _jwtModelAction: IJwtModelAction;

  constructor(
    @Logger(__filename) private logger: LoggerService) {
      
      this._jwtModelAction = IOCContainer.get<IJwtModelAction>(TYPES.JwtModelAction);
      this._key = process.env.JWT_SECRET;

     }

  /**
   * Create a JWT token for specified user
   * @param user - User object
   * @param refresh - Should be refresh the token?
   * @returns Promise with the result of the operation
   */
  public async createJWT(user: IUser, refresh?: boolean): Promise<any> {
    const duration =  process.env.NODE_ENV === "production" ? "30m" : "3d";

    const token = await jwt.sign({
      user: {
        email: user.email,
        id: user.userId,
        orgId: user.orgId
      },
    }, this._key, { expiresIn: duration });
    if (!refresh) {
      // create JWT entity instance to store in database
      const userAgent = httpContext.get("useragent");
      const tokenInstance: IJwt = {
        agent: userAgent,
        email: user.email,
        token: token,
        createdBy: user.userId
      };

      this.logger.info(`Creating new token for user id: ${user.userId}, agent: ${userAgent}`);
      // now we save the token in our token repository
      await this._jwtModelAction.createToken(tokenInstance);
    }
    return token;
  }

  /**
   * Deletes all the tokens for user in database
   * @param user - User object
   */
  /*public async deleteTokens(user: User): Promise<any> {
    await this.tokenRepository.delete({ user: user });
    this.logger.info("Deleted tokens for user id: " + user.id);
  }*/

  /**
   * Updates an old JWT token with a new one
   * @param token - Old JWT token
   * @returns The new token
   */
  public async refreshToken(user: IUser): Promise<any> {
    const tokenDB = await this._jwtModelAction.getTokenWithUser(user.token);
    if (!tokenDB) {
      throw new UnauthorizedError("Token no longer valid (already refreshed)");
    }
     const newToken = await this.createJWT(user, true);
     this.logger.info(`Refreshing user token for user id: ${tokenDB.email}, agent: ${tokenDB.agent}`);
    await this._jwtModelAction.updateToken({ email: user.email, token: newToken, lastTimeRefreshed: new Date() });
    return newToken;
  }

  /**
   * Verifies and decode a JWT token
   * @param token - JWT token encoded
   * @returns Token verification
   */
  public async verifyToken(token: string): Promise<object | string> {
     return await jwt.verify(token, this._key);
  }

  /**
   * Decode JWT token without verifying signature
   * @param token - JWT token
   * @returns Decoded token
   */
  public async decodeToken(token: string): Promise<any> {
    return await jwt.decode(token);
  }
}
