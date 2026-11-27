import "dotenv/config";
import bcrypt from "bcryptjs";
import { PrismaPg } from "@prisma/adapter-pg";

import {
  BetResult,
  BetSource,
  BetType,
  PrismaClient,
} from "../src/generated/prisma/client.js";

const connectionString = process.env.DATABASE_URL;

if (!connectionString) {
  throw new Error("DATABASE_URL não está definida.");
}

const adapter = new PrismaPg({
  connectionString,
});

const prisma = new PrismaClient({ adapter });

async function main() {
  const passwordHash = await bcrypt.hash("Winrina123!", 10);

  await prisma.admin.upsert({
    where: {
      email: "admin@winrina.test",
    },
    update: {},
    create: {
      email: "admin@winrina.test",
      passwordHash,
    },
  });

  const bets = [
    {
      id: "11111111-1111-4111-8111-111111111111",
      event: "Flamengo x Palmeiras",
      selection: "Flamengo",
      market: "Moneyline",
      sport: "Futebol",
      odds: "2.10",
      stake: "1.00",
      bookmaker: "Bet365",
      type: BetType.SIMPLE,
      eventDate: new Date("2026-11-20T21:30:00-03:00"),
      result: BetResult.GREEN,
      profitLoss: "1.10",
      source: BetSource.MANUAL,
    },
    {
      id: "22222222-2222-4222-8222-222222222222",
      event: "Arsenal x Chelsea",
      selection: "Mais de 2.5 gols",
      market: "Over Goals",
      sport: "Futebol",
      odds: "1.90",
      stake: "1.00",
      bookmaker: "Betano",
      type: BetType.SIMPLE,
      eventDate: new Date("2026-11-21T17:00:00-03:00"),
      result: BetResult.RED,
      profitLoss: "-1.00",
      source: BetSource.MANUAL,
    },
    {
      id: "33333333-3333-4333-8333-333333333333",
      event: "Real Madrid x Sevilla",
      selection: "Real Madrid -0.75",
      market: "Asian Handicap",
      sport: "Futebol",
      odds: "2.00",
      stake: "1.00",
      bookmaker: "Bet365",
      type: BetType.SIMPLE,
      eventDate: new Date("2026-11-22T17:00:00-03:00"),
      result: BetResult.HALF_GREEN,
      profitLoss: "0.50",
      source: BetSource.CSV,
    },
    {
      id: "44444444-4444-4444-8444-444444444444",
      event: "Inter x Milan",
      selection: "Inter +0.25",
      market: "Asian Handicap",
      sport: "Futebol",
      odds: "1.95",
      stake: "1.00",
      bookmaker: "Betano",
      type: BetType.SIMPLE,
      eventDate: new Date("2026-11-23T16:45:00-03:00"),
      result: BetResult.HALF_RED,
      profitLoss: "-0.50",
      source: BetSource.CSV,
    },
    {
      id: "55555555-5555-4555-8555-555555555555",
      event: "Barcelona x Valencia",
      selection: "Barcelona",
      market: "Moneyline",
      sport: "Futebol",
      odds: "1.70",
      stake: "1.00",
      bookmaker: "Bet365",
      type: BetType.SIMPLE,
      eventDate: new Date("2026-11-24T17:00:00-03:00"),
      result: BetResult.VOID,
      profitLoss: "0.00",
      source: BetSource.MANUAL,
    },
    {
      id: "66666666-6666-4666-8666-666666666666",
      event: "Liverpool x Tottenham",
      selection: "Liverpool",
      market: "Moneyline",
      sport: "Futebol",
      odds: "1.85",
      stake: "1.00",
      bookmaker: "Bet365",
      type: BetType.SIMPLE,
      eventDate: new Date("2026-11-30T17:00:00-03:00"),
      result: BetResult.PENDING,
      profitLoss: null,
      source: BetSource.MANUAL,
    },
  ];

  for (const bet of bets) {
    await prisma.bet.upsert({
      where: {
        id: bet.id,
      },
      update: {},
      create: bet,
    });
  }

  console.log("Seed concluído com sucesso.");
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });