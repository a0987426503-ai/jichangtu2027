import { z } from 'zod';
import rawProviders from '@/data/core/providers.json';
import rawPlans from '@/data/core/plans.json';
import rawAffLinks from '@/data/core/aff-links.json';
import rawCoupons from '@/data/core/coupons.json';
import type {
  CoreCoupon,
  CorePlan,
  CoreProvider,
  PlanCostMetrics,
} from '@/types/core';

export const FLAGSHIP_BRAND_ID = 'huanqiuti';
export const SHANYUE_BRAND_ID = 'shanyue';
export const GUANGSUYUN_BRAND_ID = 'guangsuyun';
export const SHANYUE_LOCKED_AFF = 'https://pps123.flashleapaff.com/#/?code=bXTk7wDp';

export const LOCKED_BRAND_ORDER = [
  'huanqiuti',
  'dalaoyun',
  'yunjixiexian',
  'shenxingjiasu',
  'liulianyuan',
  'shandianshu',
  'jilian',
  'guangsuyun',
  'yinxingren',
  'feiv',
  'shanyue',
  'lingdongyun',
  'tiziyun',
  'muguangjiasu',
  'langwang',
  'guangnianti',
  'kexin',
  'sujie',
  'bianyuan',
  'kuaili',
] as const;

const ProviderSchema = z.object({
  id: z.string().min(1),
  slug: z.string().min(1),
  rankReference: z.number().int().min(1).max(20),
  name: z.string().min(1),
  launchedYear: z.number().int().min(2015).max(2028),
  minMonthlyPrice: z.number().positive(),
  plansSummary: z.string().min(1),
  lineTypeRaw: z.string().min(1),
  lineCategory: z.enum(['dedicated', 'dedicated_bgp', 'bgp_dedicated']),
  protocolsRaw: z.string().min(1),
  protocols: z.array(z.string().min(1)).min(1),
  deviceLimitType: z.string().min(1),
  clientSupport: z.string().min(1),
  refundPolicy: z.string().min(1),
  dataUpdatedAt: z.string().min(1),
  officialProfileSummary: z.string().min(1),
  affiliateUrl: z.url(),
  affiliateCode: z.string().min(1),
  discountCode: z.string().min(1).nullable(),
  affiliateEnabled: z.literal(true),
  affiliateStatus: z.string().min(1),
  specsRecordStatus: z.literal('official_public_specs'),
  discountBenefit: z.string().min(1).nullable(),
  discountEligibility: z.string().min(1),
  discountValidUntil: z.string().min(1),
  discountSource: z.string().min(1),
  discountVerifiedAt: z.string().min(1),
  discountVerificationStatus: z.enum([
    'recorded_pending_checkout',
    'snapshot_recorded',
    'no_coupon',
  ]),
  discountStatusLabel: z.string().min(1),
});

const PlanSchema = z.object({
  id: z.string().min(1),
  brandId: z.string().min(1),
  name: z.string().min(1),
  period: z.enum(['month', 'year', 'one_time']),
  price: z.number().positive(),
  currency: z.literal('CNY'),
  dataGb: z.number().positive(),
  dataPeriod: z.enum(['monthly_reset', 'annual_total', 'lifetime_quota']),
  isPrimaryMonthly: z.boolean(),
  note: z.string(),
  sourceStatus: z.string().min(1),
  verifiedAt: z.string().nullable(),
});

const CouponSchema = z.object({
  brandId: z.string().min(1),
  brandName: z.string().min(1),
  rankReference: z.number().int().min(1).max(20),
  discountCode: z.string().min(1).nullable(),
  discountBenefit: z.string().min(1).nullable(),
  eligibility: z.string().min(1),
  validPeriod: z.string().min(1),
  source: z.string().min(1),
  checkedAt: z.string().min(1),
  verificationStatus: z.enum([
    'recorded_pending_checkout',
    'snapshot_recorded',
    'no_coupon',
  ]),
  statusLabel: z.string().min(1),
});

const parsedProviders = z.array(ProviderSchema).length(20).parse(rawProviders);
const parsedPlans = z.array(PlanSchema).length(61).parse(rawPlans);
const parsedCoupons = z.array(CouponSchema).length(20).parse(rawCoupons);

// Verify rank lock & flagship #1
parsedProviders.forEach((p, idx) => {
  if (p.id !== LOCKED_BRAND_ORDER[idx] || p.rankReference !== idx + 1) {
    throw new Error(`Core brand order violation at index ${idx}: ${p.id}`);
  }
});
if (parsedProviders[0].id !== FLAGSHIP_BRAND_ID) {
  throw new Error('Flagship rank #1 must remain huanqiuti');
}

const affBrands = (rawAffLinks as { officialBrandsAff: Array<{ brandId: string; affiliateUrl: string; discountCode: string | null }> }).officialBrandsAff;
if (!Array.isArray(affBrands) || affBrands.length !== 20) {
  throw new Error('aff-links.json must contain exactly 20 officialBrandsAff items');
}
const shanyueAff = affBrands.find((a) => a.brandId === SHANYUE_BRAND_ID);
if (!shanyueAff || shanyueAff.affiliateUrl !== SHANYUE_LOCKED_AFF) {
  throw new Error('Shanyue AFF URL lock violated');
}

export function getCoreProviders(): CoreProvider[] {
  return parsedProviders;
}

export function getCoreProviderById(brandId: string): CoreProvider | undefined {
  return parsedProviders.find((p) => p.id === brandId);
}

export function getCorePlans(): CorePlan[] {
  return parsedPlans;
}

export function getPlansByBrand(brandId: string): CorePlan[] {
  return parsedPlans.filter((p) => p.brandId === brandId);
}

export function getPrimaryMonthlyPlan(brandId: string): CorePlan | undefined {
  return (
    parsedPlans.find((p) => p.brandId === brandId && p.isPrimaryMonthly) ??
    parsedPlans.find((p) => p.brandId === brandId && p.period === 'month') ??
    parsedPlans.find((p) => p.brandId === brandId)
  );
}

export function getCoreCoupons(): CoreCoupon[] {
  return parsedCoupons;
}

export function getCouponByBrand(brandId: string): CoreCoupon | undefined {
  return parsedCoupons.find((c) => c.brandId === brandId);
}

export function computePlanCostMetrics(plan: CorePlan, multiplier = 1): PlanCostMetrics {
  const safeMult = multiplier > 0 ? multiplier : 1;
  const isAnnualTotalTrap = plan.period === 'year' && plan.dataPeriod === 'annual_total';
  const isRangeLowerBound = plan.name.includes('~') || plan.note.includes('~');

  if (plan.period === 'month') {
    const effTotal = plan.dataGb / safeMult;
    return {
      monthlyCost: plan.price,
      effectiveMonthlyGb: effTotal,
      effectiveTotalGb: effTotal,
      costPerGb: plan.price / effTotal,
      isAnnualTotalTrap: false,
      isRangeLowerBound,
    };
  }

  if (plan.period === 'year') {
    const monthlyCost = plan.price / 12;
    const rawTotalGb = plan.dataPeriod === 'annual_total' ? plan.dataGb : plan.dataGb * 12;
    const effectiveTotalGb = rawTotalGb / safeMult;
    const effectiveMonthlyGb = effectiveTotalGb / 12;
    return {
      monthlyCost,
      effectiveMonthlyGb,
      effectiveTotalGb,
      costPerGb: plan.price / effectiveTotalGb,
      isAnnualTotalTrap,
      isRangeLowerBound,
    };
  }

  // one_time lifetime_quota
  const effectiveTotalGb = plan.dataGb / safeMult;
  return {
    monthlyCost: plan.price,
    effectiveMonthlyGb: effectiveTotalGb,
    effectiveTotalGb,
    costPerGb: plan.price / effectiveTotalGb,
    isAnnualTotalTrap: false,
    isRangeLowerBound,
  };
}

export function formatPeriodBadge(plan: CorePlan): string {
  if (plan.period === 'month') return '月付 · 每月重置';
  if (plan.period === 'year') {
    return plan.dataPeriod === 'annual_total'
      ? '年付 · 整年总量（非每月重置）'
      : '年付 · 每月重置';
  }
  return '一次性 · 不限时流量包';
}
