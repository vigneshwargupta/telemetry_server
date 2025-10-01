
import { IJwt } from "../../interfaces";
import { injectable } from "inversify";
import { IJwtModelAction } from "../../actions";

@injectable()
export class JwtModelAction extends IJwtModelAction {

    constructor() { 
        super();
    }

  /**
   * 
   */
  public async createToken(jwt: IJwt): Promise<boolean> {
    let actualResult = await this.getDBModel.create(jwt)
      .then(result => {
        if (result) {
            return true;
        }
      })
      .catch(error => { 
        let xtx = error;
      return error;
      });

    return actualResult;
  }

  public async getTokenWithUser(token: string): Promise<IJwt> {
    
    let actualResult = await this.getDBModel.findOne({token: token})
      .then(result => {
        if (result) {
            return true;
        }
      })
      .catch(error => { 
        let xtx = error;
      return error;
      });

    return actualResult;
  }

  public async updateToken(jwt: IJwt): Promise<IJwt> {
    
    let actualResult = await this.getDBModel.findOneAndUpdate({userId: jwt.email}, {token: jwt.token})
      .then(result => {
        if (result) {
            return true;
        }
      })
      .catch(error => { 
        let xtx = error;
      return error;
      });

    return actualResult;
  }
}
