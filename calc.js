'use strict';

// Official Hong Kong Housing Authority (HKHA) limits.
// 2025-26: Effective 1 April 2025 (Subsidised Housing Committee).
// 2026-27: Effective 1 April 2026.
const PRH_LIMITS = Object.freeze({
  '2025-26': Object.freeze({
    1: Object.freeze({ income: 13090, asset: 291000 }),
    2: Object.freeze({ income: 20230, asset: 394000 }),
    3: Object.freeze({ income: 25100, asset: 514000 }),
    4: Object.freeze({ income: 31000, asset: 600000 }),
    5: Object.freeze({ income: 38650, asset: 666000 }),
    6: Object.freeze({ income: 45440, asset: 721000 }),
    7: Object.freeze({ income: 49930, asset: 770000 }),
    8: Object.freeze({ income: 55830, asset: 805000 }),
    9: Object.freeze({ income: 61570, asset: 892000 }),
    10: Object.freeze({ income: 67180, asset: 961000 })
  }),
  '2026-27': Object.freeze({
    1: Object.freeze({ income: 13230, asset: 295000 }),
    2: Object.freeze({ income: 20680, asset: 400000 }),
    3: Object.freeze({ income: 25870, asset: 521000 }),
    4: Object.freeze({ income: 32020, asset: 608000 }),
    5: Object.freeze({ income: 40150, asset: 675000 }),
    6: Object.freeze({ income: 46620, asset: 731000 }),
    7: Object.freeze({ income: 51400, asset: 781000 }),
    8: Object.freeze({ income: 57470, asset: 816000 }),
    9: Object.freeze({ income: 63380, asset: 904000 }),
    10: Object.freeze({ income: 69150, asset: 974000 })
  })
});

// HOS White Form (WF) & WSM limits (unchanged across 2024/25/26 exercises).
const HOS_LIMITS = Object.freeze({
  1: Object.freeze({ income: 30000, asset: 615000 }),
  2: Object.freeze({ income: 60000, asset: 1230000 })
});

const MPF_RATE = 0.05;
const MPF_CAP_PER_EARNER = 1500;
const MPF_MIN_RELEVANT_INCOME = 7100;

function clampNumber(value, min, max, fallback) {
  const num = Number(value);
  if (!Number.isFinite(num)) return fallback;
  return Math.min(max, Math.max(min, num));
}

function normalizeInput(raw = {}) {
  const scheduleYear = raw.scheduleYear === '2026-27' ? '2026-27' : '2025-26';
  const householdSize = Math.round(clampNumber(raw.householdSize, 1, 10, 2));
  const grossIncome = Math.round(clampNumber(raw.grossIncome, 0, 500000, 22000));
  const netAssets = Math.round(clampNumber(raw.netAssets, 0, 10000000, 280000));
  const deductMpf = raw.deductMpf !== false;
  const maxEarners = Math.min(4, householdSize);
  const mpfEarners = Math.round(clampNumber(raw.mpfEarners, 1, maxEarners, 1));
  const allElderly = Boolean(raw.allElderly);
  return {
    schemaVersion: 1,
    scheduleYear,
    householdSize,
    grossIncome,
    netAssets,
    deductMpf,
    mpfEarners,
    allElderly
  };
}

function computeMpfDeduction(grossIncome, deductMpf, mpfEarners) {
  if (!deductMpf || grossIncome <= 0) return 0;
  const earners = Math.max(1, Math.round(mpfEarners || 1));
  const perEarnerGross = grossIncome / earners;
  if (perEarnerGross < MPF_MIN_RELEVANT_INCOME) return 0;
  const perEarnerMpf = Math.min(perEarnerGross * MPF_RATE, MPF_CAP_PER_EARNER);
  return Math.round(perEarnerMpf * earners);
}

function evaluateScheme(assessedIncome, netAssets, incomeLimit, assetLimit) {
  const incomePass = assessedIncome <= incomeLimit;
  const assetPass = netAssets <= assetLimit;
  const status = incomePass && assetPass
    ? 'eligible'
    : !incomePass && !assetPass
      ? 'both_over'
      : !incomePass
        ? 'income_over'
        : 'asset_over';
  return {
    incomeLimit,
    assetLimit,
    incomePass,
    assetPass,
    eligible: incomePass && assetPass,
    status,
    incomeHeadroom: incomeLimit - assessedIncome,
    assetHeadroom: assetLimit - netAssets,
    incomeRatio: incomeLimit > 0 ? assessedIncome / incomeLimit : 0,
    assetRatio: assetLimit > 0 ? netAssets / assetLimit : 0
  };
}

function evaluateEligibility(rawInput = {}) {
  const config = normalizeInput(rawInput);
  const mpfDeduction = computeMpfDeduction(config.grossIncome, config.deductMpf, config.mpfEarners);
  const assessedIncome = Math.max(0, config.grossIncome - mpfDeduction);

  const prhTable = PRH_LIMITS[config.scheduleYear];
  const basePrh = prhTable[config.householdSize];
  const prhAssetLimit = basePrh.asset * (config.allElderly ? 2 : 1);
  const prh = evaluateScheme(assessedIncome, config.netAssets, basePrh.income, prhAssetLimit);
  prh.grossEquiv1Earner = Math.round(basePrh.income / (1 - MPF_RATE));

  const hosBase = config.householdSize === 1 ? HOS_LIMITS[1] : HOS_LIMITS[2];
  const hos = evaluateScheme(assessedIncome, config.netAssets, hosBase.income, hosBase.asset);

  return {
    config,
    mpfDeduction,
    assessedIncome,
    prh,
    hos
  };
}

if (typeof module !== 'undefined') {
  module.exports = {
    PRH_LIMITS,
    HOS_LIMITS,
    MPF_RATE,
    MPF_CAP_PER_EARNER,
    MPF_MIN_RELEVANT_INCOME,
    normalizeInput,
    computeMpfDeduction,
    evaluateEligibility
  };
}
