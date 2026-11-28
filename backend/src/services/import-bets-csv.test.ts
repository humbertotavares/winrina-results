import assert from "node:assert/strict";
import test from "node:test";

import { parseCreateBetInput } from "../validation/create-bet.validation.js";

test("CSV-compatible data is accepted", () => {
  const result = parseCreateBetInput({
    event: "Flamengo x Palmeiras",
    selection: "Flamengo",
    market: "Moneyline",
    sport: "Futebol",
    odds: 2.1,
    stake: 1,
    bookmaker: "Bet365",
    type: "SIMPLE",
    eventDate: "2026-12-01T21:30:00-03:00",
    result: "GREEN",
  });

  assert.equal(result.success, true);
});

test("invalid CSV-compatible odds are rejected", () => {
  const result = parseCreateBetInput({
    event: "Flamengo x Palmeiras",
    selection: "Flamengo",
    market: "Moneyline",
    odds: 1,
    stake: 1,
    bookmaker: "Bet365",
    type: "SIMPLE",
    eventDate: "2026-12-01T21:30:00-03:00",
    result: "GREEN",
  });

  assert.deepEqual(result, {
    success: false,
    message: "Odd deve ser maior que 1.",
  });
});
