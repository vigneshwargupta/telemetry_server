import * as requestPromise from "request-promise";
import { Service } from "typedi";
import { LocationItem } from "parking.domain";
import { Logger, LoggerService } from "../../logger/logger.service";
import { NearBySearchItem, NearBySearchResultItem } from "parking.domain";

@Service()
export class GeoLocationService {

    constructor(@Logger(__filename) private logger: LoggerService) {

    }

    public async getGeolocation(location: LocationItem): Promise<LocationItem> {

        let url = "https://maps.googleapis.com/maps/api/geocode/json?latlng=" + 18.594758 + "," + 73.893861 + "&sensor=true&key=" + process.env.GOOGLE_API_KEY;

        return requestPromise.get(url)
                       .then((body) => { 
                          return this.parseLocationData(body);
                        })
                        .catch((error) => { 
                            return null; 
                        });
    }

    public async getNearByGeoLocation(nearBySearchItem: NearBySearchItem): Promise<NearBySearchResultItem[]> {

        // the max radius range is 50000
        let url = "https://maps.googleapis.com/maps/api/place/nearbysearch/json" +
                    "?location=" + nearBySearchItem.latitude + "," + nearBySearchItem.longitude +
                    "&radius=5000" +
                    "&keyword=" + nearBySearchItem.keyWord +
                    "&key=" + process.env.GOOGLE_API_KEY;

        return requestPromise.get(url)
                       .then((body) => { 
                          return this.parseNearBySearchResultData(body);
                        })
                        .catch((error) => { 
                            return null; 
                        });
    }
    

    private parseLocationData(data: any): LocationItem {

        let parsedData = JSON.parse(data);
        let location: LocationItem = { } ;

        if ( parsedData && parsedData.results) {
            for (let j = 0; j < parsedData.results.length; j++) {
                for (let type = 0; type < parsedData.results[j].types.length; type++) {
                    if ( parsedData.results[j].types[type].toString() === LocationResultTypes.SublocalityLevel2.toString()) {
                        location.area =  parsedData.results[j].address_components[1].long_name;
                    }
                }
            }
        } 
        return location;
    }

    private parseNearBySearchResultData(data: any): NearBySearchResultItem[] {

        // document link: https://developers.google.com/places/web-service/search#Fields
        let parsedData = JSON.parse(data);
        let nearBySearchResultItems: NearBySearchResultItem[] ;

        if ( parsedData && parsedData.results) {
            for (let j = 0; j < parsedData.results.length; j++) {
                let nearBySearchResultItem: NearBySearchResultItem;

                nearBySearchResultItem.lat = parsedData.results[j].geometry.location.lat;
                nearBySearchResultItem.lng = parsedData.results[j].geometry.location.lng;
                nearBySearchResultItem.name = parsedData.results[j].name;
                nearBySearchResultItem.vicinity = parsedData.results[j].vicinity;

                nearBySearchResultItems.push(nearBySearchResultItem);
            }
        } 
        return nearBySearchResultItems;
    }
}

export enum LocationResultTypes {
    BusStation = "bus_station",
    Establishment = "establishment",
    PointOfInterest = "point_of_interest",
    TransitStation = "transit_station",
    Political = "political",
    Sublocality = "sublocality",
    SublocalityLevel2 = "sublocality_level_2",
    SublocalityLevel1 = "sublocality_level_1",
    Locality = "locality",
    AdministrativeAreaLevel2 = "administrative_area_level_2",
    Country = "country",
    PostalCode = "postal_code"
}

