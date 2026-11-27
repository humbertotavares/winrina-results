import type { BetResult } from "../domain/bet-result.js";

const roundToFourDecimals = (value: number): number =>
  Math.round((value + Number.EPSILON) * 10_000) / 10_000;

export function calculateProfitLoss(stake: number, odds: number, result: BetResult): number | null {
  if (stake <= 0) {
    throw new Error("Stake must be greater than zero.");
  }

  if (odds <= 1) {
    throw new Error("Odds must be greater than one.");
  }

  switch (result) {
    case "GREEN":
      return roundToFourDecimals(stake * (odds - 1));
    case "RED":
      return -stake;
    case "HALF_GREEN":
      return roundToFourDecimals((stake / 2) * (odds - 1));
    case "HALF_RED":
      return roundToFourDecimals(-stake / 2);
    case "VOID":
      return 0;
    case "PENDING":
      return null;
  }
}
