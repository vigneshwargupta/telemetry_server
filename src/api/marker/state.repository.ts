import { Service } from "typedi";
import { Repository, EntityRepository, Between } from "typeorm";
import { State } from "./state.model";

@Service()
@EntityRepository(State)
export class StateRepository extends Repository<State> {

  /**
   * 
   */
  public async createState(state: State): Promise<number> {

    let actualResult = await this.insert(state)
      .then(result => {
        return result.identifiers[0];
      })
      .catch(error => error);

    return actualResult;
  }


  /**
   * 
   */
  public async isCityExists(stateName: string, cityName: string): Promise<boolean> {
    let isExists = false;

    let markerLocation = await this.findOne({
      where: {
        stateName: stateName
      }
    });

    if (markerLocation != null && markerLocation.cities.length > 0) {
      let cities =  markerLocation.cities.find(item => item.cityName === cityName);
      if (cities != null) {
        isExists = true;
      }
    }

    return isExists;
  }

    /**
   * 
   */
  public async updateState(state: State): Promise<State> {

    let actualResult = await this.save(state)
                          .catch(error => error);

    return actualResult;
  }
}
