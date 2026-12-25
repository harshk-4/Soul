export const DEFAULT_USD_TO_INR_RATE = 85;

export const QUIET_BLOOM_GST_RATE = 0.12;

export function getUsdToInrRate(): number {
  const raw = process.env.NEXT_PUBLIC_USD_TO_INR_RATE;
  if (!raw) return DEFAULT_USD_TO_INR_RATE;
  const parsed = Number(raw);
  return Number.isFinite(parsed) && parsed > 0 ? parsed : DEFAULT_USD_TO_INR_RATE;
}

export function convertUsdToInr(usdAmount: number, rate = getUsdToInrRate()): number {
  return Math.round(usdAmount * rate);
}

export function formatInr(inrAmount: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(inrAmount);
}

export interface RoomPricingOption {
  id: 'twin' | 'private';
  value: 'Twin sharing (US$600 + 12% GST)' | 'Private room (US$750 + 12% GST)';
  baseUsd: number;
  gstUsd: number;
  totalUsd: number;
}

export const QUIET_BLOOM_ROOM_OPTIONS: readonly RoomPricingOption[] = [
  {
    id: 'twin',
    value: 'Twin sharing (US$600 + 12% GST)',
    baseUsd: 600,
    gstUsd: 72,
    totalUsd: 672,
  },
  {
    id: 'private',
    value: 'Private room (US$750 + 12% GST)',
    baseUsd: 750,
    gstUsd: 90,
    totalUsd: 840,
  },
] as const;
