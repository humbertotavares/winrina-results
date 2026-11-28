import assert from "node:assert/strict";
import test from "node:test";

import type { DashboardBet } from "../domain/dashboard.js";
import { calculateDashboardMetrics } from "./calculate-dashboard-metrics.js";

const bets: DashboardBet[] = [
  {
    odds: 2.1,
    stake: 1,
    result: "GREEN",
    profitLoss: 1.1,
  },
  {
    odds: 1.9,
    stake: 1,
    result: "RED",
    profitLoss: -1,
  },
  {
    odds: 2,
    stake: 1,
    result: "HALF_GREEN",
    profitLoss: 0.5,
  },
  {
    odds: 1.95,
    stake: 1,
    result: "HALF_RED",
    profitLoss: -0.5,
  },
  {
    odds: 1.7,
    stake: 1,
    result: "VOID",
    profitLoss: 0,
  },
];

test("calculates dashboard metrics correctly", () => {
  assert.deepEqual(calculateDashboardMetrics(bets), {
    totalBets: 5,
    profitLoss: 0.1,
    totalStake: 5,
    roi: 2,
    progression: 0.07,
    winRate: 50,
    averageOdds: 1.93,
  });
});

test("returns zero metrics for an empty dataset", () => {
  assert.deepEqual(calculateDashboardMetrics([]), {
    totalBets: 0,
    profitLoss: 0,
    totalStake: 0,
    roi: 0,
    progression: 0,
    winRate: 0,
    averageOdds: 0,
  });
});

test("VOID does not participate in win rate", () => {
  const result = calculateDashboardMetrics([
    {
      odds: 2,
      stake: 1,
      result: "VOID",
      profitLoss: 0,
    },
  ]);

  assert.equal(result.winRate, 0);
});
