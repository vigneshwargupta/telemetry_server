import { PointsItem } from "parking.domain";
import { injectable } from "inversify";
import "../helpers/extend";
import { IHaversineFormula } from "../interfaces";

@injectable()
export class HaversineFormula implements IHaversineFormula {
    
    private readonly earthRadius: number;// in KM
    private _bearingChange: 69; // angle change every 69m and which actually change the seconds.
    private _bearing: number;
    private readonly _decimalUpTo: number;

    private _φ1: number;
    private _λ1: number;
    private _φ2: number;
    private _λ2: number;
    private _parkingWidth: number;

    constructor() {
        this.earthRadius = 6371;
        this._decimalUpTo = 6;
     }


     /**
      * 
      * 
      */
     public initialize(points: PointsItem): void {
        this._φ1 = points.startLatilude.toRad();
        this._λ1 = points.startLongitude.toRad();
        this._φ2 = points.endLatitude.toRad();
        this._λ2 = points.endLongitude.toRad();
        this._parkingWidth = points.parkingWidth.toKilometer();
     }

    
    
     /**
      * 
      */
    public calculateBearing(distance: number): number {
       
      // if (distance === 0 || distance > this._bearingChange) {
               /* Formula:	θ = atan2( sin Δλ ⋅ cos φ2 , cos φ1 ⋅ sin φ2 − sin φ1 ⋅ cos φ2 ⋅ cos Δλ )
        where	φ1,λ1 is the start point, φ2,λ2 the end point (Δλ is the difference in longitude) */
        let Δλ = this._λ2 - this._λ1;
        let y = Math.sin(Δλ) * Math.cos(this._φ2);

        let x = Math.cos(this._φ1) * Math.sin(this._φ2) - Math.sin(this._φ1) * 
                Math.cos(this._φ2) * Math.cos(Δλ);
                
        let θ  = Math.atan2(y, x);

        // Since atan2 returns values in the range -π ... +π (that is, -180° ... +180°), 
        // to normalise the result to a compass bearing (in the range 0° ... 360°, with −ve values 
        // transformed into the range 180° ... 360°), convert to degrees and then use (θ+360) % 360,
        //  where % is (floating point) modulo.
        // Also need to check do we need to convert if output is positive
        θ = θ.upToDecimal(this._decimalUpTo).toDeg();
        
        // keep in degree don't conver to radian  
        this._bearing = (θ + 360) % 360;
        // this.bearing = this.toRadian(θ);
       // }
 

        return this._bearing;
    }


      
     /**
      * 
      */
     public calculateBearingWithDimensions(lat1: number, lat2: number, lng1: number, lng2: number): number {
       
              /* Formula:	θ = atan2( sin Δλ ⋅ cos φ2 , cos φ1 ⋅ sin φ2 − sin φ1 ⋅ cos φ2 ⋅ cos Δλ )
       where	φ1,λ1 is the start point, φ2,λ2 the end point (Δλ is the difference in longitude) */
       let Δλ = lng2 - lng1;
       let y = Math.sin(Δλ) * Math.cos(lat2);

       let x = Math.cos(lat1) * Math.sin(lat2) - Math.sin(lat1) * 
               Math.cos(lat2) * Math.cos(Δλ);
               
       let θ  = Math.atan2(y, x);

       // Since atan2 returns values in the range -π ... +π (that is, -180° ... +180°), 
       // to normalise the result to a compass bearing (in the range 0° ... 360°, with −ve values 
       // transformed into the range 180° ... 360°), convert to degrees and then use (θ+360) % 360,
       //  where % is (floating point) modulo.
       // Also need to check do we need to convert if output is positive
       θ = θ.toDeg().upToDecimal(this._decimalUpTo);
       
       // keep in degree don't conver to radian  
       this._bearing = (θ + 360) % 360;
       // this.bearing = this.toRadian(θ);


       return this._bearing;
   }


     /**
      * 
      */
    public calculateEndPoint(φ1: number, λ1: number, bearing: number, distance?: number): PointsItem {
       /* Formula:	φ2 = asin( sin φ1 ⋅ cos δ + cos φ1 ⋅ sin δ ⋅ cos θ )
                    λ2 = λ1 + atan2( sin θ ⋅ sin δ ⋅ cos φ1, cos δ − sin φ1 ⋅ sin φ2 )
                    where	φ is latitude, λ is longitude, θ is the bearing (clockwise from north), δ is the angular distance d/R; d being the distance travelled, R the earth’s radius */
        let d = distance || this._parkingWidth;
        let r = this.earthRadius;       
        let φ2 = Math.asin( Math.sin(φ1.toRad()) * Math.cos(d/r) + Math.cos(φ1.toRad()) 
                            * Math.sin(d/r) * Math.cos(bearing.toRad())); // output in radians

        let λ2 = λ1.toRad() + Math.atan2( Math.sin(bearing.toRad()) * Math.sin(d/r) * Math.cos(φ1.toRad()),
                                  Math.cos(d/r) - Math.sin(φ1.toRad()) * Math.sin(φ2));

        φ2 = φ2.toDeg().upToDecimal(this._decimalUpTo);
        λ2 = λ2.toDeg().upToDecimal(this._decimalUpTo);

        // The longitude can be normalised to −180…+180 using (lon+540)%360-180
        let newPoints: PointsItem = {startLatilude: φ1.upToDecimal(this._decimalUpTo), startLongitude: λ1.upToDecimal(this._decimalUpTo), endLatitude: φ2, endLongitude: λ2, parkingWidth:  distance || this._parkingWidth};

        newPoints.midPointLatitude = (newPoints.startLatilude - (newPoints.startLatilude - newPoints.endLatitude) / 2 );
        newPoints.midPointLongitude = (newPoints.startLongitude - (newPoints.startLongitude - newPoints.endLongitude) / 2 );

        return newPoints;
    } 
    
     /**
      * 
      */
     public calculateDistance(): number {
        /*  formula:	a = sin²(Δφ/2) + cos φ1 ⋅ cos φ2 ⋅ sin²(Δλ/2)
                        c = 2 ⋅ atan2( √a, √(1−a) )
                        d = R ⋅ c */
         let r = this.earthRadius.toMeter();     

         let Δφ = (this._φ2 - this._φ1);
         let Δλ = (this._λ2 - this._λ1);

         let a = Math.sin(Δφ/2) * Math.sin(Δφ/2) +
                    Math.cos(this._φ1) * Math.cos(this._φ2) *
                    Math.sin(Δλ/2) * Math.sin(Δλ/2);
        let c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));

        let d = r * c;
        
        // distance in meters
         return d;
     } 
}

