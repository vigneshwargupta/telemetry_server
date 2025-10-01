export class OrganizationItem {
    orgId?: number;
    orgDescription: string;
    orgCode: string;
    Detail: OrganizationDetailsItem;
    isAllowedAdvanceBooking?: boolean;
    unbockSlotTime?: number;
    isPayLater?: boolean;
	parkingId?: number;
}


export class OrganizationDetailsItem {
    ownerName: string;
    bankAccount: string;
    bankName: string;
    accountHolderName: string;
  }
  