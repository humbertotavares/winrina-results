import assert from "node:assert/strict";
import test from "node:test";

import { parseBetResultUpdate } from "./update-bet-result.validation.js";

test("accepts a valid result", () => {
  assert.deepEqual(parseBetResultUpdate({ result: "GREEN" }), {
    success: true,
    result: "GREEN",
  });
});

test("accepts PENDING", () => {
  assert.deepEqual(parseBetResultUpdate({ result: "PENDING" }), {
    success: true,
    result: "PENDING",
  });
});

test("rejects invalid result", () => {
  assert.deepEqual(parseBetResultUpdate({ result: "WIN" }), {
    success: false,
    message: "Resultado inválido.",
  });
});
