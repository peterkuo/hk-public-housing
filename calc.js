/* Auto-generated single-engine calc.js by webapp-kit/tools/compile-calc.mjs (v1.2).
 * Source of truth: tools/calculator-kit/descriptor.json -> calc-descriptor.js + calc-kit.js.
 */
(function (root, factory) {
  const api = factory(root);
  if (typeof module === 'object' && module.exports) {
    module.exports = api;
  }
  root.hkPublicHousingCalc = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, (root) => {
  'use strict';

  const CK = (typeof module === 'object' && module.exports)
    ? require('./calc-kit.js')
    : root.CalculatorKit;
  const DESC = (typeof module === 'object' && module.exports)
    ? require('./calc-descriptor.js')
    : root.CalculatorDescriptor;

  if (!CK || !DESC) {
    throw new Error('hk-public-housing: calc-kit.js and calc-descriptor.js must be loaded before calc.js');
  }

  const engine = CK.createCalculatorEngine(DESC);

  const LAW_META = Object.freeze({
    ruleSetId: "hk-ha-prh-2026-27",
    region: "HK",
    taxYear: "2026/27",
    effectiveFrom: "2026-04-01",
    effectiveTo: "2027-03-31",
    reviewDue: "2027-04-01",
    authority: "Hong Kong Housing Authority (HKHA) — 2026/27 Public Rental Housing (PRH) Income & Net Asset Limits (Effective 1 April 2026)",
    officialUrl: "https://www.housingauthority.gov.hk/en/flat-application/income-and-asset-limits/index.html",
    currency: "HKD",
    timeZone: "Asia/Hong_Kong"
  });

  const STORAGE_KEYS = Object.freeze({
    stateV2: 'hk-public-housing-state-v2',
    mirrorV2: 'hk-public-housing-mirror-v2',
    optIn: 'hk-public-housing-optin-v2',
    optInGen: 'hk-public-housing-optingen-v2',
    lang: 'hk-public-housing-lang-v1'
  });

  const DEFAULTS = Object.freeze({
  "scheduleYear": "2026-27",
  "householdSize": "2",
  "monthlyGrossIncomeHkd": "20000",
  "monthlyMandatoryMpfHkd": "0",
  "netAssetsHkd": "200000",
  "allElderly60Plus": "no"
});

  const PRESETS = Object.freeze({
  "default2p": {
    "scheduleYear": "2026-27",
    "householdSize": "2",
    "monthlyGrossIncomeHkd": "20000",
    "monthlyMandatoryMpfHkd": "0",
    "netAssetsHkd": "200000",
    "allElderly60Plus": "no"
  },
  "singleMpf": {
    "scheduleYear": "2026-27",
    "householdSize": "1",
    "monthlyGrossIncomeHkd": "13900",
    "monthlyMandatoryMpfHkd": "695",
    "netAssetsHkd": "100000",
    "allElderly60Plus": "no"
  },
  "family4p": {
    "scheduleYear": "2026-27",
    "householdSize": "4",
    "monthlyGrossIncomeHkd": "32000",
    "monthlyMandatoryMpfHkd": "0",
    "netAssetsHkd": "608000",
    "allElderly60Plus": "no"
  },
  "elderly2p": {
    "scheduleYear": "2026-27",
    "householdSize": "2",
    "monthlyGrossIncomeHkd": "15000",
    "monthlyMandatoryMpfHkd": "0",
    "netAssetsHkd": "750000",
    "allElderly60Plus": "yes"
  }
});

  const DEFAULT_EVAL_DATE = '2026-06-01';

  function createDefaultRuntimeState() {
    return { ...DEFAULTS };
  }

  function normalizeOutputVal(v) {
    if (typeof v === 'bigint') {
      const n = Number(v);
      return Number.isSafeInteger(n) ? n : v.toString();
    }
    return v;
  }

  function evaluate(input, options) {
    if (!input || typeof input !== 'object' || Array.isArray(input)) {
      return { ok: false, reason: 'invalid-input', errorField: null, errors: [] };
    }
    const evalDate = (options && Object.prototype.hasOwnProperty.call(options, 'evaluationDate') && options.evaluationDate !== undefined)
      ? options.evaluationDate
      : DEFAULT_EVAL_DATE;

    const res = engine.evaluate(input, { evaluationDate: evalDate });
    if (!res || !res.actionsAllowed) {
      const firstErr = Array.isArray(res?.errors) && res.errors.length ? res.errors[0] : null;
      return {
        ok: false,
        reason: res?.reason || firstErr?.code || 'validation-error',
        errorField: res?.errorField || firstErr?.field || (res?.reason === 'invalid-evaluation-date' ? 'evaluationDate' : null),
        errors: res?.errors || []
      };
    }

    const out = {
      ok: true,
      ruleSetId: res.snapshot.ruleSetId,
      evaluationDate: res.snapshot.evaluationDate
    };
    for (const [k, v] of Object.entries(res.snapshot.outputs || {})) {
      out[k] = normalizeOutputVal(v);
    }
    return out;
  }

  function evaluateRuntimeWithDrafts(state, drafts, options) {
    const merged = { ...(state || DEFAULTS), ...(drafts || {}) };
    return evaluate(merged, options);
  }

  function isValidStateV2(raw) {
    if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return false;
    for (const k of Object.keys(DEFAULTS)) {
      if (!Object.prototype.hasOwnProperty.call(raw, k)) return false;
      if (typeof raw[k] !== 'string' && typeof raw[k] !== 'number') return false;
    }
    return evaluate(raw).ok === true;
  }

  return Object.freeze({
    LAW_META,
    STORAGE_KEYS,
    DEFAULTS,
    PRESETS,
    DEFAULT_EVAL_DATE,
    createDefaultRuntimeState,
    isValidStateV2,
    compute: evaluate,
    computeHkPublicHousing: evaluate,
    evaluateRuntimeWithDrafts
  });
});
