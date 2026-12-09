const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const ts = require('typescript');
const source = fs.readFileSync(path.join(__dirname, '../src/lib/pricing.ts'), 'utf8');
const compiled = ts.transpileModule(source, { compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 } });
const loaded = { exports: {} };
vm.runInNewContext(compiled.outputText, { module: loaded, exports: loaded.exports });
const { apiSubscriptionPrice: quote } = loaded.exports;
const starter = { id: 'starter', monthlyPriceNet: 15, yearlyPriceNet: 180, currency: 'EUR', limits: { seats: 1 } };
assert.equal(quote(starter, 3, 'monthly').totalCents, 2500);
assert.equal(quote(starter, 3, 'yearly').totalCents, 30000);
// Backend rate and allowance changes must affect the rendered quote.
assert.equal(quote({ ...starter, monthlyPriceNet: 17.5 }, 3, 'monthly').totalCents, 2750);
assert.equal(quote({ ...starter, limits: { seats: 3 } }, 3, 'monthly').totalCents, 1500);
assert.equal(quote({ ...starter, limits: { seats: 5 } }, 1, 'monthly').users, 5);
for (const plan of [
  undefined,
  { ...starter, monthlyPriceNet: null },
  { ...starter, monthlyPriceNet: -1 },
  { ...starter, monthlyPriceNet: '15' },
  { ...starter, currency: 'USD' },
])
  assert.equal(quote(plan, 3, 'monthly'), null);
assert.equal(quote({ ...starter, limits: undefined }, 3, 'monthly').totalCents, 2500);
assert.equal(quote({ ...starter, yearlyPriceNet: null }, 3, 'yearly'), null);
for (const count of [0, -1, 1.5, 101, NaN]) assert.equal(quote(starter, count, 'monthly'), null);
console.log('Pricing checks passed: API rates, API seat allowances, monthly/yearly totals, unavailable prices and input limits.');
