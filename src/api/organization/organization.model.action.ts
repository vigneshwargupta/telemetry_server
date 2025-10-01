
import { IOrganization } from "../../interfaces";
import { injectable } from "inversify";
import { IOrganizationModelAction, ICounterAction} from "../../actions";
import { IOCContainer } from "../../ioc/ioc.config";
import { TYPES } from "../../types/types";


@injectable()
export class OrganizationModelAction extends IOrganizationModelAction {
 
    private _counterAction: ICounterAction; 

    constructor() { 
        super();
        this._counterAction = IOCContainer.get<ICounterAction>(TYPES.CounterAction);
    }

  /**
   * 
   */
  public async createOrganization(organization: IOrganization): Promise<number> {
    organization.orgId = await this._counterAction.getNextSequence("orgId");

    let actualResult = await this.getDBModel.create(organization)
      .then(result => {
        return result;
      })
      .catch(error => { 
        let xtx = error;
      return error;
      });

    return actualResult;
  }

  public async getOrganizationById(orgId: number):Promise<IOrganization>{
    let actualResult = await this.getDBModel.find({orgId: orgId})
    .then(result => {
      return result;
    })
    .catch(err => {
      return err;
    });
    return actualResult;
  }
}
