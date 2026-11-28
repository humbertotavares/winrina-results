import { findAllBets } from "../repositories/bet.repository.js";

export async function listPublicBets() {
  const bets = await findAllBets();

  return bets.map((bet) => ({
    id: bet.id,
    event: bet.event,
    selection: bet.selection,
    market: bet.market,
    sport: bet.sport,
    odds: Number(bet.odds),
    stake: Number(bet.stake),
    bookmaker: bet.bookmaker,
    type: bet.type,
    eventDate: bet.eventDate,
    result: bet.result,
    profitLoss: bet.profitLoss === null ? null : Number(bet.profitLoss),
  }));
}
