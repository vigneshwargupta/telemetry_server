import { Entity, Column } from "typeorm";
// import { Marker } from "./marker.model";

@Entity("city")
export class City {

  @Column()
  cityName: string;
  
  // @Column(type => Marker)
  // areas: Marker[];
}
