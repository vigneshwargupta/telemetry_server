
export interface IJwt {
  token: string;
  issuedAt?: Date;
  lastTimeRefreshed?: Date;
  agent?: string;
  email?: string;
  createdBy?: any; //userId reference
}
