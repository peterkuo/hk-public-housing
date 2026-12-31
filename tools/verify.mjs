import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
import { createCalculatorEngine } from './calculator-kit/runtime/engine.mjs';

const require = createRequire(import.meta.url);
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const read = rel => fs.readFileSync(path.join(root, rel), 'utf8');

const calc = require(path.join(root, 'calc.js'));
const shell = require(path.join(root, 'calc-shell.js'));
const descriptor = require(path.join(root, 'calc-descriptor.js'));
const descriptorJson = JSON.parse(read('tools/calculator-kit/descriptor.json'));
const oracles = JSON.parse(read('tools/oracles/index.json'));
const { messages, matchLanguage, detectLanguage } = require(path.join(root, 'locales.js'));

test('R219 test scope is versioned, linked and confirmed', () => {
  const profile = JSON.parse(read('tools/test-profile.json'));
  const verMatch = read('version.js').match(/RELEASE\s*=\s*'(v\d+)'/);
  assert.ok(verMatch, 'version.js must define RELEASE');
  assert.equal(profile.status, 'confirmed');
  assert.equal(profile.checkedVersion, verMatch[1]);
  assert.ok(Array.isArray(profile.tasks) && profile.tasks.length >= 1);
  assert.match(read('docs/HANDOFF.md'), /\]\(\.\.\/tools\/test-profile\.json\)/);
});

test('HTML invariants, zero inline styles, mobile first-screen 3 metrics, manual copy box, and SHA-256 CSP offline bundle', () => {
  const html = read('index.html');
  assert.match(html, /<html\b[^>]*\blang="zh-HK"[^>]*\bdata-region="HK"/);
  assert.doesNotMatch(html, /\sstyle="/);
  assert.match(html, /<dialog\b[^>]*\bid="aboutDialog"[^>]*\baria-labelledby="aboutTitle"/);
  assert.match(html, /id="msStatusVal"/);
  assert.match(html, /id="msNetIncomeVal"/);
  assert.match(html, /id="msAssetLimitVal"/);
  assert.match(html, /id="manualCopyBox"/);
  assert.match(html, /<svg[^>]*class="brand-ico"[^>]*>[\s\S]*?<rect\b/);
  const offline = read('offline.html');
  assert.match(offline, /Content-Security-Policy/);
  assert.match(offline, /sha256-/);
  assert.deepStrictEqual(descriptor, descriptorJson);
});

test('Trilingual zh-HK + zh-TW + en dictionary completeness (including update & recovery keys)', () => {
  assert.deepEqual(Object.keys(messages).sort(), ['en', 'zh-HK', 'zh-TW']);
  const hkKeys = Object.keys(messages['zh-HK']).sort();
  assert.deepStrictEqual(Object.keys(messages['zh-TW']).sort(), hkKeys);
  assert.deepStrictEqual(Object.keys(messages.en).sort(), hkKeys);
  for (const k of ['checking', 'latest', 'updated', 'updateFailed', 'conflictNotice', 'corruptNotice', 'clearFailedNotice', 'clearCorruptOnly', 'manualCopyLabel']) {
    assert.ok(messages['zh-HK'][k] && messages['zh-TW'][k] && messages.en[k], `missing key ${k}`);
  }
  assert.equal(matchLanguage('zh-HK'), 'zh-HK');
  assert.equal(matchLanguage('zh-TW'), 'zh-TW');
  assert.equal(matchLanguage('en-GB'), 'en');
  assert.equal(detectLanguage(['ja-JP']), 'zh-HK');
});

test('Default scheduleYear is 2026-27 (fixes T1 statutory OUTDATED_YEAR bug)', () => {
  const def = calc.createDefaultRuntimeState();
  assert.equal(def.scheduleYear, '2026-27');
  const res = calc.computeHkPublicHousing(def);
  assert.equal(res.ok, true);
  assert.equal(res.incomeLimitHkd, 20680);
  assert.equal(res.assetLimitHkd, 400000);
  assert.equal(res.eligible, true);
});

test('All 34 independent-hand-calculation Oracles match BOTH computeHkPublicHousing AND native descriptor engine', () => {
  const engine = createCalculatorEngine(descriptor);
  assert.ok(oracles.cases.length >= 34);
  for (const c of oracles.cases) {
    assert.equal(c.origin, 'independent-hand-calculation');
    const opt = { evaluationDate: c.evaluationDate };
    const a = calc.computeHkPublicHousing(c.input, opt);
    assert.equal(a.ok, true, `calc.js failed on ${c.id}: ${a.reason}`);
    const bRes = engine.evaluate(c.input, opt);
    assert.ok(bRes && bRes.snapshot && bRes.snapshot.outputs, `descriptor engine failed on ${c.id}`);
    const b = bRes.snapshot.outputs;
    for (const [k, exp] of Object.entries(c.expected)) {
      assert.strictEqual(a[k], exp, `calc.js mismatch ${c.id}.${k}`);
      if (typeof exp === 'number') {
        assert.strictEqual(Number(b[k]), exp, `descriptor mismatch ${c.id}.${k}`);
      } else {
        assert.strictEqual(b[k], exp, `descriptor mismatch ${c.id}.${k}`);
      }
    }
  }
});

test('Dual-layer input validation rejects out-of-window/malformed dates, decimals, negative & grouped amounts in BOTH engines', () => {
  const engine = createCalculatorEngine(descriptor);
  const base = calc.createDefaultRuntimeState();

  assert.equal(calc.computeHkPublicHousing(base, { evaluationDate: '2025-03-31' }).ok, false);
  assert.equal(calc.computeHkPublicHousing(base, { evaluationDate: '2027-04-01' }).ok, false);
  assert.equal(engine.evaluate(base, { evaluationDate: '2025-03-31' }).actionsAllowed, false);
  assert.equal(engine.evaluate(base, { evaluationDate: '2027-04-01' }).actionsAllowed, false);

  for (const badDate of ['2026-02-30', '2026-04-31', 'not-a-date', '', 20260601]) {
    const r = calc.computeHkPublicHousing(base, { evaluationDate: badDate });
    assert.equal(r.ok, false, `calc.js should reject evaluationDate=${badDate}`);
    const nr = engine.evaluate(base, { evaluationDate: badDate });
    assert.equal(nr.actionsAllowed, false, `engine.mjs should reject evaluationDate=${badDate}`);
  }

  for (const badInc of ['', '-1', '500001', '20,000', '.5', '20000.5', Number.NaN]) {
    assert.equal(calc.computeHkPublicHousing({ ...base, monthlyGrossIncomeHkd: badInc }).ok, false);
    assert.equal(engine.evaluate({ ...base, monthlyGrossIncomeHkd: badInc }, { evaluationDate: '2026-06-01' }).actionsAllowed, false);
  }

  for (const badSize of ['', '0', '11', '2.5', '-1']) {
    assert.equal(calc.computeHkPublicHousing({ ...base, householdSize: badSize }).ok, false);
    assert.equal(engine.evaluate({ ...base, householdSize: badSize }, { evaluationDate: '2026-06-01' }).actionsAllowed, false);
  }

  assert.equal(calc.computeHkPublicHousing({ ...base, scheduleYear: '2024-25' }).ok, false);
  assert.equal(calc.computeHkPublicHousing({ ...base, allElderly60Plus: 'true' }).ok, false);
  assert.equal(calc.evaluateRuntimeWithDrafts(base, { monthlyGrossIncomeHkd: 'abc' }).ok, false);
});

test('Locked calc-shell.js guards: pre-write isValidV2 blocks invalid state & clearAllAppStorage detects removal failure', () => {
  const mem = new Map();
  let failRemove = false;
  globalThis.localStorage = {
    getItem: k => (mem.has(k) ? mem.get(k) : null),
    setItem: (k, v) => { mem.set(k, String(v)); },
    removeItem: k => { if (failRemove) throw new Error('blocked'); mem.delete(k); }
  };
  const adapter = shell.createStorageAdapter(calc.STORAGE_KEYS, {
    isValidV2: calc.isValidStateV2,
    runtimeToV2: r => ({ ...r }),
    v2ToRuntime: v => ({ ...v })
  });
  adapter.bootFromStorage();
  assert.equal(adapter.writeStateV2({ ...calc.createDefaultRuntimeState(), householdSize: '99' }, true), false);
  assert.equal(adapter.writeStateV2(calc.createDefaultRuntimeState(), true), true);
  failRemove = true;
  assert.equal(adapter.clearAllAppStorage(), false);
  assert.equal(adapter.getState().clearFailedError, true);
  failRemove = false;
  assert.equal(adapter.clearAllAppStorage(), true);
});
