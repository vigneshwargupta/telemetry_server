import {
    Body, Get, Post, Res,
    JsonController, Param, NotFoundError,
    BadRequestError, QueryParam, Authorized
  } from "routing-controllers";
  import { Response } from "express";
  import { Validator } from "class-validator";
  import { ApiResponse, HTTP_STATUS_CODE } from "../../handlers/api.response.handler";
  import { UserService } from "./user.service";
  import { UserItem } from "parking.domain";
import { ServerResponseStatus } from "../../response/server.response.status";
  
  @JsonController("/user/")
  export class UserController {
  
    constructor(private userService: UserService) { }
    /**
     * GET request to get all users
     */
    @Get("")
    @Authorized()
    public async getUsers(@Res() response: Response, @QueryParam("page") page = 0): Promise<Response> {
      const apiResponse = new ApiResponse<UserItem[]>(response);

      const userData = await this.userService.findAll(page);
      return apiResponse
        .withData(userData)
        .withStatusCode(HTTP_STATUS_CODE.OK)
        .withServiceStatus(ServerResponseStatus.Ok, "")
        .build();
    }
  
    /**
     * GET request to get user by ID
     */
    @Get(":id")
    @Authorized()
    public async getUserByID(@Res() response: Response, @Param("id") id: number): Promise<Response> {
      const apiResponse = new ApiResponse<UserItem>(response);

      const userDB = await this.userService.getUserByID(id);
      if (!userDB) {
        return apiResponse
        .withData(null)
        .withStatusCode(HTTP_STATUS_CODE.OK)
        .withServiceStatus(ServerResponseStatus.Ok, "norecordfound")
        .build();
      }
      return apiResponse
        .withData(userDB)
        .withStatusCode(HTTP_STATUS_CODE.OK)
        .withServiceStatus(ServerResponseStatus.Ok, "")
        .build();
    }

  
    /**
     * POST request to create a new user in database
     */
    @Post("create")
    public async createUser(@Res() response: Response, @Body({ required: true })user: UserItem): Promise<Response> {
      const apiResponse = new ApiResponse<Boolean>(response);
      const validator = new Validator();

      if (validator.isEmpty(user.password)) {
        return apiResponse
          .withData(null)
          .withStatusCode(HTTP_STATUS_CODE.OK)
          .withServiceStatus(ServerResponseStatus.Error, "passwordempty")
          .build();
      }
      if (user.password !== undefined && validator.isEmpty(user.password)) {
        return apiResponse
        .withData(null)
        .withStatusCode(HTTP_STATUS_CODE.OK)
        .withServiceStatus(ServerResponseStatus.Error, "passwordnotvalid")
        .build();
      }
      /*if (!/^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{8,}$/.test(user.password)) {
        throw new BadRequestError("Password must be at least 8 characters and have one letter and one number");
      }*/
      const userExists = await this.userService.userExistsByEmail(user.email);
      if (userExists) {
        return apiResponse
          .withData(null)
          .withStatusCode(HTTP_STATUS_CODE.OK)
          .withServiceStatus(ServerResponseStatus.Error, "useralreadyexists")
          .build();
      }
      const result = await this.userService.createUser(user);
      return new ApiResponse(response)
        .withData(result)
        .withStatusCode(HTTP_STATUS_CODE.CREATED)
        .build();
    }

  }
  
