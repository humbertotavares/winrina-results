import type { BetResult } from "./bet-result.js";

export interface DashboardBet {
  odds: number;
  stake: number;
  result: BetResult;
  profitLoss: number;
}

export interface DashboardMetrics {
  totalBets: number;
  profitLoss: number;
  totalStake: number;
  roi: number;
  progression: number;
  winRate: number;
  averageOdds: number;
}
