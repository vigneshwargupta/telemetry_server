import { Entity, Column, ManyToOne, OneToMany } from "typeorm";
import { Country } from "./country.model";
import { City } from "./city.model";

@Entity("state")
export class State {

  @Column()
  stateName: string;

  @Column(type => City)
  cities?: City[];
}
