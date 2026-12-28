import assert from "node:assert/strict";
import test from "node:test";
import {
  eurosToCents, formatCents, formatMoney, formatPercent,
  netFromGrossCents, parseAmountToCents, rateToBasisPoints, vatFromNetCents,
} from "../src/lib/numbers.ts";

const nbsp = "\u00a0";

test("percentages follow each language's typography", () => {
  assert.equal(formatPercent(20, "de"), `20${nbsp}%`);
  assert.equal(formatPercent(4.9, "de"), `4,9${nbsp}%`);
  assert.equal(formatPercent(25.5, "en"), "25.5%");
  assert.equal(formatPercent(68, "en", 0), "68%");
  assert.equal(formatPercent(Number.NaN, "en"), "-");
});

test("money renders from cents, with optional whole-amount style", () => {
  assert.equal(formatCents(123450, "de"), `€${nbsp}1.234,50`);
  assert.equal(formatCents(123450, "en"), "€1,234.50");
  assert.equal(formatMoney(15, "de", { fraction: "auto" }), `€${nbsp}15`);
  assert.equal(formatMoney(12.5, "en", { fraction: "auto" }), "€12.50");
  assert.equal(formatCents(500, "en", { currency: "GBP" }), "£5.00");
  assert.equal(eurosToCents(1.15), 115);
});

test("amount input accepts both locales' separators", () => {
  for (const [input, locale, cents] of [
    ["1.234,56", "de", 123456], ["1,234.56", "en", 123456], ["1,234.56", "de", 123456],
    ["1234,5", "en", 123450], ["1 234.56", "de", 123456], ["€ 99", "en", 9900],
    ["1.000", "de", 100000], ["1.000", "en", 100], ["12,000", "en", 1200000], ["12,000", "de", 1200],
    ["0,005", "de", 1], ["0,004", "de", 0], [".5", "en", 50], ["1.000.000", "en", 100000000],
  ]) assert.equal(parseAmountToCents(input, locale), cents, `${input} (${locale})`);
  for (const input of ["", "abc", "-5", "1,2,3", "1.23.4", "1.000,5.0"]) {
    assert.equal(parseAmountToCents(input, "de"), null, input);
  }
});

test("VAT maths in cents keeps net + VAT equal to gross", () => {
  assert.equal(rateToBasisPoints(4.9), 490);
  assert.equal(vatFromNetCents(100000, 2000), 20000);
  assert.equal(vatFromNetCents(5, 2000), 1); // 0.01 € rounds half up
  assert.equal(netFromGrossCents(10490, 490), 10000);
  assert.equal(netFromGrossCents(-12000, 2000), -10000);
  for (const bp of [2000, 1300, 1000, 490, 2550, 210]) {
    for (let gross = 0; gross < 5000; gross += 7) {
      const net = netFromGrossCents(gross, bp);
      assert.ok(Math.abs(net + vatFromNetCents(net, bp) - gross) <= 1, `${gross} at ${bp}`);
    }
  }
});
