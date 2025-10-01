
import { injectable } from "inversify";
import { ICounterAction } from "../actions";

@injectable()
export class CounterModelAction extends ICounterAction {

    constructor() { 
        super();
    }

  /**
   * 
   */
  public async getNextSequence(entityName: string): Promise<number> {

    let newCounter = await this.getDBModel.findOneAndUpdate({ _id: entityName}, { $inc: { seq: 1 } })
      .then(result => {
        return result.seq;
      })
      .catch(error => { 
        let xtx = error;
      return error;
      });

    return newCounter;
  }
}
