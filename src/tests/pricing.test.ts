import { afterEach, describe, expect, it } from 'vitest';
import {
  DEFAULT_USD_TO_INR_RATE,
  QUIET_BLOOM_ROOM_OPTIONS,
  convertUsdToInr,
  formatInr,
  getUsdToInrRate,
} from '@/lib/retreat/pricing';

describe('Quiet Bloom retreat pricing helper', () => {
  const originalRate = process.env.NEXT_PUBLIC_USD_TO_INR_RATE;

  afterEach(() => {
    if (originalRate === undefined) {
      delete process.env.NEXT_PUBLIC_USD_TO_INR_RATE;
    } else {
      process.env.NEXT_PUBLIC_USD_TO_INR_RATE = originalRate;
    }
  });

  it('maintains exact approved USD base, 12% GST, and total amounts', () => {
    const [twin, privateRoom] = QUIET_BLOOM_ROOM_OPTIONS;
    expect(twin.baseUsd).toBe(600);
    expect(twin.gstUsd).toBe(72);
    expect(twin.totalUsd).toBe(672);

    expect(privateRoom.baseUsd).toBe(750);
    expect(privateRoom.gstUsd).toBe(90);
    expect(privateRoom.totalUsd).toBe(840);
  });

  it('uses configurable NEXT_PUBLIC_USD_TO_INR_RATE with safe fallback', () => {
    delete process.env.NEXT_PUBLIC_USD_TO_INR_RATE;
    expect(getUsdToInrRate()).toBe(DEFAULT_USD_TO_INR_RATE);

    process.env.NEXT_PUBLIC_USD_TO_INR_RATE = '86.5';
    expect(getUsdToInrRate()).toBe(86.5);
    expect(convertUsdToInr(672)).toBe(58128);

    process.env.NEXT_PUBLIC_USD_TO_INR_RATE = 'invalid';
    expect(getUsdToInrRate()).toBe(DEFAULT_USD_TO_INR_RATE);
  });

  it('formats INR amounts with Indian digit grouping', () => {
    expect(formatInr(57120)).toContain('57,120');
    expect(formatInr(71400)).toContain('71,400');
  });
});
