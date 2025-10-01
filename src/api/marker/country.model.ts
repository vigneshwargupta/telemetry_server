import { Entity, Column } from "typeorm";
import {  State } from "./state.model";


@Entity("country")
export class Country {

  @Column()
  countryName: string;

  @Column(type => State)
  states?: State[];
}
