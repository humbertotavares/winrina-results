import assert from "node:assert/strict";
import test from "node:test";

import { parseCreateBetInput } from "./create-bet.validation.js";

const validBet = {
  event: "Flamengo x Palmeiras",
  selection: "Flamengo",
  market: "Moneyline",
  odds: 2.1,
  stake: 1,
  bookmaker: "Bet365",
  type: "SIMPLE",
  eventDate: "2026-11-28T21:30:00-03:00",
};

test("accepts a valid bet and applies defaults", () => {
  const result = parseCreateBetInput(validBet);

  assert.equal(result.success, true);

  if (result.success) {
    assert.equal(result.data.sport, "Futebol");
    assert.equal(result.data.result, "PENDING");
  }
});

test("rejects odds less than or equal to one", () => {
  const result = parseCreateBetInput({
    ...validBet,
    odds: 1,
  });

  assert.deepEqual(result, {
    success: false,
    message: "Odd deve ser maior que 1.",
  });
});

test("rejects invalid bet type", () => {
  const result = parseCreateBetInput({
    ...validBet,
    type: "INVALID",
  });

  assert.deepEqual(result, {
    success: false,
    message: "Tipo de aposta inválido.",
  });
});
