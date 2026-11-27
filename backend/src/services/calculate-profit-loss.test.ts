import assert from "node:assert/strict";
import test from "node:test";

import { calculateProfitLoss } from "./calculate-profit-loss.js";

test("GREEN returns full profit", () => {
  assert.equal(calculateProfitLoss(1, 2, "GREEN"), 1);
});

test("RED returns negative stake", () => {
  assert.equal(calculateProfitLoss(1, 2, "RED"), -1);
});

test("HALF_GREEN returns profit over half stake", () => {
  assert.equal(calculateProfitLoss(1, 2, "HALF_GREEN"), 0.5);
});

test("HALF_RED loses half stake", () => {
  assert.equal(calculateProfitLoss(1, 2, "HALF_RED"), -0.5);
});

test("VOID returns zero", () => {
  assert.equal(calculateProfitLoss(1, 2, "VOID"), 0);
});

test("PENDING has no realized P/L", () => {
  assert.equal(calculateProfitLoss(1, 2, "PENDING"), null);
});

test("supports fractional odds calculations", () => {
  assert.equal(calculateProfitLoss(1, 1.769, "GREEN"), 0.769);
});

test("rejects non-positive stake", () => {
  assert.throws(() => calculateProfitLoss(0, 2, "GREEN"), /Stake must be greater than zero/);
});

test("rejects odds less than or equal to one", () => {
  assert.throws(() => calculateProfitLoss(1, 1, "GREEN"), /Odds must be greater than one/);
});
