import test from "node:test";
import assert from "node:assert/strict";
import { calculateEmi, validate } from "../src/utils/emi.js";

test("EMI for 10,00,000 at 10% for 120 months", () => {
  const { emi, totalInterest } = calculateEmi(1000000, 10, 120);
  assert.ok(Math.abs(emi - 13215.07) < 0.01);
  assert.ok(Math.abs(totalInterest - 585808.4) < 5);
});

test("EMI with 0% interest", () => {
  assert.equal(calculateEmi(120000, 0, 12).emi, 10000);
});

test("valid input has no errors", () => {
  assert.deepEqual(validate({ amount: "500000", rate: "8.5", tenure: "60" }), {});
});

test("invalid input returns errors", () => {
  const errors = validate({ amount: "", rate: "-2", tenure: "2.5" });
  assert.ok(errors.amount && errors.rate && errors.tenure);
});
