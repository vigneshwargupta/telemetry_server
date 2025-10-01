import { Service, Container, Inject } from "typedi";
import { DeleteResult } from "typeorm";
import { Logger, LoggerService } from "../../logger/logger.service";
import { JWTService } from "../auth/jwt.service";
import { UserItem } from "parking.domain";
import { TYPES } from "../../types/types";
import { IUser, IOrganization } from "../../interfaces";
import { IOrganizationModelAction } from "../../actions";
import { IOCContainer } from "../../ioc/ioc.config";
import { OrganizationItem } from "../../item/organizationItem";

@Service()
export class OrganizationService {

  private _modelActions: IOrganizationModelAction;


  constructor(
    @Logger(__filename) private logger: LoggerService) {
  
        this._modelActions = IOCContainer.get<IOrganizationModelAction>(TYPES.OrganizationModelAction);
     }


  /**
   * Creates a new user
   */
  public async createOrganization(org: OrganizationItem): Promise<number> {
     let organization: IOrganization = {
      ordCode: org.orgCode,
      orgDescription: org.orgDescription,
      Detail: org.Detail,
      isPayLater: org.isPayLater,
      isAllowedAdvanceBooking: org.isAllowedAdvanceBooking,
      unbockSlotTime: org.unbockSlotTime,
      parkingId: org.parkingId,
     };

    let recordInserted = await this._modelActions.createOrganization(organization);  
    return recordInserted;
  }
}
