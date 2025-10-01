import {
    Body, Get, Res,
    JsonController, Authorized
  } from "routing-controllers";
  import { Response } from "express";
  import { ApiResponse, HTTP_STATUS_CODE } from "../../handlers/api.response.handler";
  import { OrganizationService } from "./organization.service";
  import { OrganizationItem } from "../../item/organizationItem";
import { ServerResponseStatus } from "../../response/server.response.status";
  
  @JsonController("/organization/")
  export class OrganizationController {
  
    constructor(private organizationService: OrganizationService) { }
    /**
     * GET request to get all users
     */
    @Get("")
    @Authorized()
    public async createOrganization(@Res() response: Response, @Body({ required: true })org: OrganizationItem): Promise<Response> {
      const userData = await this.organizationService.createOrganization(org);
      return new ApiResponse(response)
        .withData(userData)
        .withStatusCode(HTTP_STATUS_CODE.OK)
        .withServiceStatus(ServerResponseStatus.Ok, "")
        .build();
    }

  }
  
