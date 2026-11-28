import type { DashboardBet } from "../domain/dashboard.js";
import { findResolvedBets } from "../repositories/bet.repository.js";
import { calculateDashboardMetrics } from "./calculate-dashboard-metrics.js";

export async function getDashboard() {
  const bets = await findResolvedBets();

  const normalizedBets: DashboardBet[] = bets.map((bet) => ({
    odds: Number(bet.odds),
    stake: Number(bet.stake),
    result: bet.result,
    profitLoss: bet.profitLoss === null ? 0 : Number(bet.profitLoss),
  }));

  return calculateDashboardMetrics(normalizedBets);
}
