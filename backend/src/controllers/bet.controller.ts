import type { Request, Response } from "express";

import { createManualBet } from "../services/create-manual-bet.js";
import { parseCreateBetInput } from "../validation/create-bet.validation.js";
import { listPublicBets } from "../services/list-public-bets.js";
import { updateBetResult } from "../services/update-bet-result.js";
import { parseBetResultUpdate } from "../validation/update-bet-result.validation.js";

export async function createBet(request: Request, response: Response) {
  const validation = parseCreateBetInput(request.body);

  if (!validation.success) {
    return response.status(400).json({
      error: {
        code: "VALIDATION_ERROR",
        message: validation.message,
      },
    });
  }

  try {
    const bet = await createManualBet(validation.data);

    return response.status(201).json({
      ...bet,
      odds: Number(bet.odds),
      stake: Number(bet.stake),
      profitLoss: bet.profitLoss === null ? null : Number(bet.profitLoss),
    });
  } catch (error) {
    console.error("Failed to create bet:", error);

    return response.status(500).json({
      error: {
        code: "INTERNAL_ERROR",
        message: "Não foi possível cadastrar a aposta.",
      },
    });
  }
}

export async function listBets(_request: Request, response: Response) {
  try {
    const bets = await listPublicBets();

    return response.status(200).json({
      bets,
    });
  } catch (error) {
    console.error("Failed to list bets:", error);

    return response.status(500).json({
      error: {
        code: "INTERNAL_ERROR",
        message: "Não foi possível consultar o histórico.",
      },
    });
  }
}

export async function changeBetResult(request: Request<{ id: string }>, response: Response) {
  const validation = parseBetResultUpdate(request.body);

  if (!validation.success) {
    return response.status(400).json({
      error: {
        code: "VALIDATION_ERROR",
        message: validation.message,
      },
    });
  }

  const bet = await updateBetResult(request.params.id, validation.result);

  if (!bet) {
    return response.status(404).json({
      error: {
        code: "BET_NOT_FOUND",
        message: "Aposta não encontrada.",
      },
    });
  }

  return response.status(200).json({
    id: bet.id,
    result: bet.result,
    profitLoss: bet.profitLoss === null ? null : Number(bet.profitLoss),
  });
}
