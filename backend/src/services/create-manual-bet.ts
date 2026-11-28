import type { CreateBetInput } from "../domain/bet.js";
import { insertManualBet } from "../repositories/bet.repository.js";
import { calculateProfitLoss } from "./calculate-profit-loss.js";

export function createManualBet(input: CreateBetInput) {
  const profitLoss = calculateProfitLoss(input.stake, input.odds, input.result);

  return insertManualBet({
    ...input,
    profitLoss,
  });
}
