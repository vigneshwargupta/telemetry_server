export interface IParkingRule {
  parkingRuleId?: number;
  orgId?: number;
  rule?: IRules;
  overtimeCharge?: IRules;
  peakCharge?: IPeakCharges;
}

export interface IRules {
  parkingCharge?: number;
  parkingRule?: string; // hour/daily/monthly/holiday/free
  parkingHours?: number;
}

export interface IPeakCharges {
  charge?: number;
  timeStart?: number; // 9 / 10 in 24 hr clock
  forLength?: number;  // it will save congestion for .5hr, 1hr, 2hr, 
}
