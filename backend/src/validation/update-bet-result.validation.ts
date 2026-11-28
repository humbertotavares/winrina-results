import type { BetResult } from "../domain/bet-result.js";

type ValidationResult = { success: true; result: BetResult } | { success: false; message: string };

const allowedResults: BetResult[] = ["PENDING", "GREEN", "RED", "HALF_GREEN", "HALF_RED", "VOID"];

export function parseBetResultUpdate(body: unknown): ValidationResult {
  if (!body || typeof body !== "object" || Array.isArray(body)) {
    return {
      success: false,
      message: "Resultado é obrigatório.",
    };
  }

  const result = (body as Record<string, unknown>).result;

  if (typeof result !== "string" || !allowedResults.includes(result as BetResult)) {
    return {
      success: false,
      message: "Resultado inválido.",
    };
  }

  return {
    success: true,
    result: result as BetResult,
  };
}
