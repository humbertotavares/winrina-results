import type { BetResult } from "./bet-result.js";

export type BetType = "SIMPLE" | "MULTIPLE";

export interface CreateBetInput {
  event: string;
  selection: string;
  market: string;
  sport: string;
  odds: number;
  stake: number;
  bookmaker: string;
  type: BetType;
  eventDate: Date;
  result: BetResult;
}
