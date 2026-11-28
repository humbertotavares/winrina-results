import type { DashboardBet, DashboardMetrics } from "../domain/dashboard.js";

const BANKROLL_UNITS = 150;

function round(value: number): number {
  return Math.round((value + Number.EPSILON) * 100) / 100;
}

function calculateWinRate(bets: DashboardBet[]): number {
  const wins = bets.filter((bet) => bet.result === "GREEN" || bet.result === "HALF_GREEN").length;

  const losses = bets.filter((bet) => bet.result === "RED" || bet.result === "HALF_RED").length;

  const decisions = wins + losses;

  return decisions === 0 ? 0 : round((wins / decisions) * 100);
}

function calculateAverageOdds(bets: DashboardBet[]): number {
  if (bets.length === 0) {
    return 0;
  }

  const totalOdds = bets.reduce((sum, bet) => sum + bet.odds, 0);

  return round(totalOdds / bets.length);
}

export function calculateDashboardMetrics(bets: DashboardBet[]): DashboardMetrics {
  const profitLoss = bets.reduce((sum, bet) => sum + bet.profitLoss, 0);

  const totalStake = bets.reduce((sum, bet) => sum + bet.stake, 0);

  const roi = totalStake === 0 ? 0 : (profitLoss / totalStake) * 100;

  return {
    totalBets: bets.length,
    profitLoss: round(profitLoss),
    totalStake: round(totalStake),
    roi: round(roi),
    progression: round((profitLoss / BANKROLL_UNITS) * 100),
    winRate: calculateWinRate(bets),
    averageOdds: calculateAverageOdds(bets),
  };
}
