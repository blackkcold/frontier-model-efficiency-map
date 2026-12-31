const assert = require('node:assert/strict');
const test = require('node:test');
const fs = require('node:fs');
const vm = require('node:vm');
const context = { window: {} };
vm.runInNewContext(fs.readFileSync(require.resolve('../data.js'), 'utf8'), context);
const D = context.window.MODEL_DATA;

const find = (family, effort) => D.models.find(d => d.family === family && d.effort === effort);
const pending = (family, effort) => D.unbenchmarkedModels.find(d => d.family === family && d.effort === effort);

test('1214 contributes four current, paired AA v5.1.1 measurements (Non-reasoning, Low, High, Max)', () => {
  const lookup = d => /1214/.test(d.family) || d.modelId === 'deepseek-flash';
  const points = D.models.filter(lookup);
  assert.equal(points.length, 4);
  assert.ok(D.unbenchmarkedModels.every(d => !lookup(d)));
  const byEffort = Object.fromEntries(points.map(d => [d.effort, d]));
  assert.deepEqual([byEffort.none.intelligence, byEffort.none.cost], [25, 0.72]);
  assert.deepEqual([byEffort.low.intelligence, byEffort.low.cost], [35, 0.77]);
  assert.deepEqual([byEffort.high.intelligence, byEffort.high.cost], [37, 1.14]);
  assert.deepEqual([byEffort.max.intelligence, byEffort.max.cost], [40, 1.17]);
  for (const d of points) {
    assert.equal(d.status, 'current');
    assert.equal(d.measured, true);
    assert.equal(d.benchmarkStatus, undefined);
    assert.equal(d.intelligenceRange, undefined);
    assert.equal(d.costRange, undefined);
    assert.ok(D.planOffers.every(p => !(d.family in (p.limits || {})) && !(d.family in (p.served || {}))));
  }
  assert.ok(D.sources.some(s => s.url === 'https://artificialanalysis.ai/models/deepseek-v4-1-flash/providers'));
});

test('1017 is historical and not recommended from subscription-cost carryovers', () => {
  const archived = D.models.filter(d => /1017/.test(d.family));
  assert.equal(archived.length, 3);
  for (const d of archived) {
    assert.equal(d.status, 'historical');
    assert.equal(d.featured, undefined);
    assert.ok(D.planOffers.every(p => !(d.family in (p.limits || {})) && !(d.family in (p.served || {}))));
  }
  assert.equal(D.models.find(d => d.featured === 'open-value').family, 'MiMo V2.6 Pro');
});

test('v5.1.1 current points are paired, unique, and carry the re-based values', () => {
  const current = D.models.filter(d => d.status === 'current');
  assert.equal(current.length, 79);
  const seen = new Set();
  for (const d of current) {
    assert.ok(d.provider in D.providerColors, d.provider);
    assert.ok(Number.isInteger(d.intelligence) && d.intelligence >= 0 && d.intelligence <= 100, `${d.family}/${d.effort}`);
    assert.ok(typeof d.cost === 'number' && d.cost > 0, `${d.family}/${d.effort}`);
    assert.equal(d.measured, true);
    const key = `${d.family}|${d.effort}`;
    assert.ok(!seen.has(key), `duplicate ${key}`);
    seen.add(key);
  }
  for (const [family, effort, index, cost] of [
    ['Claude Fable 5.2', 'max', 62, 32.67],
    ['Claude Opus 5.6', 'max', 65, 11.54],
    ['Claude Opus 5.6', 'xhigh', 62, 3.48],
    ['Claude Opus 5.6', 'high', 61, 2.2],
    ['Claude Sonnet 5.6', 'max', 59, 7.96],
    ['Claude Sonnet 5.6', 'low', 46, 0.56],
    ['GPT-6.3 Astra', 'max', 61, 9.33],
    ['GPT-6.3 Astra', 'persistent', 61, 32.18],
    ['Gemini 4 Neon', 'xhigh', 59, 10.81],
    ['Gemini 4 Neon', 'medium', 51, 3.58],
    ['Gemini 4 Carbon', 'high', 55, 8.75],
    ['GPT-6.2 Sol', 'max', 54, 1.14],
    ['GPT-6.2 Sol', 'medium', 48, 0.47],
    ['Gemini Helium', 'minimal', 21, 0.18],
    ['Gemini Helium', 'low', 25, 0.27],
    ['Gemini Helium', 'medium', 40, 0.91],
    ['Gemini Helium', 'high', 50, 2.25],
    ['Gemini Helium', 'xhigh', 55, 3.8],
    ['Grok 4.7', 'low', 28, 4.28],
    ['Grok 4.7', 'high', 34, 11.6],
    ['Grok 4.7', 'xhigh', 34, 14.48],
    ['Ling 3.3 Flash', 'default', 41, 4.58],
    ['GLM-5.4', 'low', 27, 8.42],
    ['GLM-5.4', 'max', 37, 9.25],
    ['MiniMax-M4', 'low', 38, 1.19],
    ['MiniMax-M4', 'max', 43, 1.8],
    ['MiMo V2.6 Pro', 'default', 27, 0.32],
    ['Kimi K3.1 Pro', 'max', 43, 4.55],
    ['Kimi K3.2 Flash', 'low', 28, 0.24],
    ['Kimi K3.2 Flash', 'medium', 33, 0.4],
    ['Kimi K3.2 Flash', 'high', 39, 0.55],
    ['Kimi K3.2 Flash', 'xhigh', 41, 0.67],
    ['Kimi K3.2 Flash', 'max', 44, 1.13],
    ['GLM-5.3 Flash', 'max', 26, 1.26],
  ]) {
    const d = find(family, effort);
    assert.ok(d, `${family}/${effort} missing`);
    assert.equal(d.status, 'current');
    assert.equal(d.intelligence, index, `${family}/${effort} index`);
    assert.equal(d.cost, cost, `${family}/${effort} cost`);
  }
  assert.equal(D.correction.minimal, 1);
  assert.equal(D.correction.persistent, 1);
});

test('v5.1.1 unmeasured variants are listed as pending, not drawn with stale values', () => {
  for (const [family, effort] of [
    ['GLM-5.4', 'high'],
    ['Kimi K3.1 Pro', 'high'],
    ['MiMo V2.6 Flash', 'default'],
    ['MiniMax-M4', 'medium'],
    ['MiniMax-M4', 'high'],
    ['MiniMax-M4', 'xhigh'],
  ]) {
    assert.equal(find(family, effort), undefined, `${family}/${effort} must not be drawn`);
    const d = pending(family, effort);
    assert.ok(d, `${family}/${effort} pending row missing`);
    assert.equal(d.benchmarkStatus, 'pending');
    assert.equal(d.intelligence, null);
    assert.equal(d.cost, null);
    assert.equal(d.measured, false);
  }
  assert.equal(D.baseline.model, 'GPT-6 Luna');
  assert.equal(D.baseline.effort, 'max');
  assert.equal(D.baseline.costPerTask, 0.27);
  assert.equal(Math.max(...D.models.filter(d => d.status === 'current').map(d => d.intelligence)), 65);
  for (const effort of ['low', 'medium', 'high', 'xhigh', 'max']) {
    assert.equal(find('Claude Opus 5.5', effort).status, 'deprecated');
    assert.equal(find('Claude Sonnet 5.5', effort).status, 'deprecated');
  }
});

test('Ling 3.3 Flash now has a paired AA v5.1.1 task cost and enters the chart; Ling 3.2 is deprecated', () => {
  const d = find('Ling 3.3 Flash', 'default');
  assert.ok(d, 'Ling 3.3 Flash chart point missing');
  assert.equal(d.provider, 'inclusionAI');
  assert.equal(d.modelId, 'ling-3-3-flash');
  assert.equal(d.status, 'current');
  assert.equal(d.measured, true);
  assert.deepEqual([d.intelligence, d.cost], [41, 4.58]);
  assert.equal(pending('Ling 3.3 Flash', 'default'), undefined);
  assert.ok(D.sources.some(s => s.url === 'https://artificialanalysis.ai/models/ling-3-3-flash'));
  const old = find('Ling 3.2 Flash', 'default');
  assert.equal(old.status, 'deprecated');
  assert.deepEqual([old.intelligence, old.cost], [30, 6.25]);
  assert.equal(D.unbenchmarkedModels.length, 6);
});
