import type { BetResult } from "../domain/bet-result.js";
import {
  findBetById,
  updateBetResult as persistBetResult,
} from "../repositories/bet.repository.js";
import { calculateProfitLoss } from "./calculate-profit-loss.js";

export async function updateBetResult(id: string, result: BetResult) {
  const bet = await findBetById(id);

  if (!bet) {
    return null;
  }

  const profitLoss = calculateProfitLoss(Number(bet.stake), Number(bet.odds), result);

  return persistBetResult(id, result, profitLoss);
}
