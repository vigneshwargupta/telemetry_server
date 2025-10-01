export interface IOrganization {
  orgId?: number;
  orgDescription: string;
  ordCode: string;
  isAllowedAdvanceBooking?: boolean;
  unbockSlotTime?: number;
  isPayLater?: boolean;
	parkingId?: number;
  Detail: IOrganizationDetails;
}

export interface IOrganizationDetails {
  ownerName: string;
  bankAccount: string;
  bankName: string;
  accountHolderName: string;
}
