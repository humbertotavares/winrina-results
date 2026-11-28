import type { Request, Response } from "express";

import { importBetsCsv } from "../services/import-bets-csv.js";

export async function importBets(request: Request, response: Response) {
  if (!request.file) {
    return response.status(400).json({
      error: {
        code: "INVALID_FILE",
        message: "Um arquivo CSV válido deve ser informado.",
      },
    });
  }

  try {
    const csvContent = request.file.buffer.toString("utf-8");
    const result = await importBetsCsv(csvContent);

    return response.status(200).json(result);
  } catch (error) {
    console.error("Failed to import CSV:", error);

    return response.status(400).json({
      error: {
        code: "INVALID_FILE",
        message: "Não foi possível processar o arquivo CSV.",
      },
    });
  }
}
