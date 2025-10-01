import { Post, UseBefore, JsonController, Res, Body, NotFoundError, BadRequestError, UnauthorizedError } from "routing-controllers";
import { Response } from "express";
import { Validator } from "class-validator";
import { ApiResponse, HTTP_STATUS_CODE } from "../../handlers/api.response.handler";
import { UserService } from "../user/user.service";
import { UserItem } from "parking.domain";
import { JWTService } from "./jwt.service";
import { ServerResponseStatus } from "../../response/server.response.status";

@JsonController("/auth")
export class AuthController {

  constructor(private userService: UserService) { }

  /**
   * POST Request to Login user with email and password data
   * @param response - Response object
   * @param user - User object
   * @returns Login response
   */
  @Post("/login")
  public async login(@Res() response: Response, @Body({ required: true }) user: UserItem): Promise<Response> {
    const validator = new Validator();
    if (!validator.isEmail(user.email) || validator.isEmpty(user.email)) {
      throw new BadRequestError("Not valid email");
    }
    if (validator.isEmpty(user.password)) {
      throw new BadRequestError("Password field empty");
    }
    const userDB = await this.userService.userExistsByEmail(user.email);
    const apiResponse = new ApiResponse<Boolean | UserItem>(response);
    if (!userDB) {
      return apiResponse
      .withResData(userDB)
      .withStatusCode(HTTP_STATUS_CODE.OK)
      .withServiceStatus(ServerResponseStatus.Error, "invalidEmail")
      .build();
    }
    const loginResponse = await this.userService.loginUser(user);
    if (loginResponse) {
      return apiResponse
        .withResData(loginResponse)
        .withStatusCode(HTTP_STATUS_CODE.OK)
        .withServiceStatus(ServerResponseStatus.Ok, "")
        .build();
    } else {
     // throw new UnauthorizedError("Wrong password");
     return apiResponse
        .withResData(loginResponse)
        .withStatusCode(HTTP_STATUS_CODE.OK)
        .withServiceStatus(ServerResponseStatus.Error, "invalidCrendentials")
        .build();
    }
  }
}
