export interface IBooking {
  bookingId?: number;
  bookingType?: string;
  bookingFor?: string;
  latitude?: number;
  longitude?: number;
  userId?: number;
  area?: string;
  timeOfBooing?: Date;
  bookingHours?: string;
  dateOfBooking?: Date;
  timeToLeave?: string;
  vehicleNumber?: string;
  isActive?: boolean;
  parkingSlotNumber?: string;
  parkingOwnerOrgId?: number;
  parkingNumber?: string;
  payLater?: boolean;
  clientTime?: string;
  timezoneOffset?: number;

  orderDetail?: IOrder;

  dateBookedFor?: Date;
  timeToStartAt?: Date;

  isAdvance?: boolean;
}

export interface IOrder {
  orderId?: Number;
  amount: Number;
  email?: String;
  mobileNumber?: Number;
  isPaid: Boolean;
}
