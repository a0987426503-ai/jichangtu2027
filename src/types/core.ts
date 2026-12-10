export type LineCategory = 'dedicated' | 'dedicated_bgp' | 'bgp_dedicated';
export type PlanPeriod = 'month' | 'year' | 'one_time';
export type DataPeriod = 'monthly_reset' | 'annual_total' | 'lifetime_quota';
export type CouponVerificationStatus =
  | 'recorded_pending_checkout'
  | 'snapshot_recorded'
  | 'no_coupon';

export interface CoreProvider {
  id: string;
  slug: string;
  rankReference: number;
  name: string;
  launchedYear: number;
  minMonthlyPrice: number;
  plansSummary: string;
  lineTypeRaw: string;
  lineCategory: LineCategory;
  protocolsRaw: string;
  protocols: string[];
  deviceLimitType: string;
  clientSupport: string;
  refundPolicy: string;
  dataUpdatedAt: string;
  officialProfileSummary: string;
  affiliateUrl: string;
  affiliateCode: string;
  discountCode: string | null;
  affiliateEnabled: boolean;
  affiliateStatus: string;
  specsRecordStatus: string;
  discountBenefit: string | null;
  discountEligibility: string;
  discountValidUntil: string;
  discountSource: string;
  discountVerifiedAt: string;
  discountVerificationStatus: CouponVerificationStatus;
  discountStatusLabel: string;
}

export interface CorePlan {
  id: string;
  brandId: string;
  name: string;
  period: PlanPeriod;
  price: number;
  currency: 'CNY';
  dataGb: number;
  dataPeriod: DataPeriod;
  isPrimaryMonthly: boolean;
  note: string;
  sourceStatus: string;
  verifiedAt: string | null;
}

export interface CoreCoupon {
  brandId: string;
  brandName: string;
  rankReference: number;
  discountCode: string | null;
  discountBenefit: string | null;
  eligibility: string;
  validPeriod: string;
  source: string;
  checkedAt: string;
  verificationStatus: CouponVerificationStatus;
  statusLabel: string;
}

export interface PlanCostMetrics {
  monthlyCost: number;
  effectiveMonthlyGb: number;
  effectiveTotalGb: number;
  costPerGb: number;
  isAnnualTotalTrap: boolean;
  isRangeLowerBound: boolean;
}

export interface PageSeoMeta {
  title: string;
  description: string;
  path: string;
  noindex?: boolean;
  nofollow?: boolean;
  ogType?: 'website' | 'article';
  updatedAt?: string;
  schemas?: Record<string, unknown>[];
}
