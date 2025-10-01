export interface IUser {
    objectId?: any;
    userId?: number; // it is always emailId which is unique
    orgId?: number;
    userTypes?: [];
    name?: string;
    email?: string;
    password: string;
    isActive?: string;
    vehicles?: UserVehicle[];
    lastLogin?: Date;
    createdAt?: string;
    updatedAt?: Date;
    deletedAt?: Date;
    token?: string;
  }

export class UserVehicle {
  vehicleType: string;
  vehicleNumber: string;
}
