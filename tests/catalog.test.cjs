const assert = require('node:assert/strict');
const test = require('node:test');
const fs = require('node:fs');
const vm = require('node:vm');
const context = { window: {} };
vm.runInNewContext(fs.readFileSync(require.resolve('../data.js'), 'utf8'), context);
const D = context.window.MODEL_DATA;

test('1214 contributes exactly one current, paired AA Max measurement', () => {
  const lookup = d => /1214/.test(d.family) || d.modelId === 'deepseek-flash';
  const points = D.models.filter(lookup);
  assert.equal(points.length, 1);
  assert.ok(D.unbenchmarkedModels.every(d => !lookup(d)));
  const [d] = points;
  assert.equal(d.status, 'current');
  assert.equal(d.measured, true);
  assert.equal(d.effort, 'max');
  assert.equal(d.intelligence, 41);
  assert.equal(d.cost, 0.86);
  assert.equal(d.benchmarkStatus, undefined);
  assert.equal(d.intelligenceRange, undefined);
  assert.equal(d.costRange, undefined);
  assert.ok(D.planOffers.every(p => !(d.family in (p.limits || {})) && !(d.family in (p.served || {}))));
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
test('measured additions preserve exact edition, statuses, and paired coordinates', () => {
  const find = (family, effort) => D.models.find(d => d.family === family && d.effort === effort);
  for (const [family, effort, index, cost] of [
    ['Ling 3.2 Flash', 'default', 33, 0.76],
    ['GPT-6.3 Astra', 'persistent', 63, 18.53],
    ['GPT-6.3 Astra', 'max', 64, 6.13],
    ['MiniMax-M4', 'low', 40, 1.32],
    ['MiniMax-M4', 'medium', 41, 1.43],
    ['MiniMax-M4', 'high', 40, 1.57],
    ['MiniMax-M4', 'xhigh', 42, 1.81],
    ['MiniMax-M4', 'max', 47, 1.74],
  ]) {
    const d = find(family, effort);
    assert.ok(d && d.provider in D.providerColors);
    assert.equal(d.status, 'current');
    assert.equal(d.measured, true);
    assert.equal(d.intelligence, index);
    assert.equal(d.cost, cost);
  }
  assert.equal(D.correction.persistent, 1);
  assert.equal(find('GPT-6.2 Astra', 'max').status, 'deprecated');
  assert.equal(find('Gemini 4 Argon', 'high').status, 'deprecated');
});
