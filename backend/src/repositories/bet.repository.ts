import { prisma } from "../config/prisma.js";
import type { BetResult } from "../domain/bet-result.js";
import type { BetType, CreateBetInput } from "../domain/bet.js";

interface CreateBetRecord extends CreateBetInput {
  result: BetResult;
  type: BetType;
  profitLoss: number | null;
}

export function insertManualBet(data: CreateBetRecord) {
  return prisma.bet.create({
    data: {
      event: data.event,
      selection: data.selection,
      market: data.market,
      sport: data.sport,
      odds: data.odds.toString(),
      stake: data.stake.toFixed(2),
      bookmaker: data.bookmaker,
      type: data.type,
      eventDate: data.eventDate,
      result: data.result,
      profitLoss: data.profitLoss === null ? null : data.profitLoss.toFixed(4),
      source: "MANUAL",
    },
  });
}

export function findAllBets() {
  return prisma.bet.findMany({
    orderBy: {
      eventDate: "desc",
    },
  });
}

export function findBetById(id: string) {
  return prisma.bet.findUnique({
    where: { id },
  });
}

export function updateBetResult(id: string, result: BetResult, profitLoss: number | null) {
  return prisma.bet.update({
    where: { id },
    data: {
      result,
      profitLoss: profitLoss === null ? null : profitLoss.toFixed(4),
    },
  });
}

export function findResolvedBets() {
  return prisma.bet.findMany({
    where: {
      result: {
        not: "PENDING",
      },
    },
    select: {
      odds: true,
      stake: true,
      result: true,
      profitLoss: true,
    },
  });
}

export function insertCsvBet(data: CreateBetRecord) {
  return prisma.bet.create({
    data: {
      event: data.event,
      selection: data.selection,
      market: data.market,
      sport: data.sport,
      odds: data.odds.toString(),
      stake: data.stake.toFixed(2),
      bookmaker: data.bookmaker,
      type: data.type,
      eventDate: data.eventDate,
      result: data.result,
      profitLoss: data.profitLoss === null ? null : data.profitLoss.toFixed(4),
      source: "CSV",
    },
  });
}
