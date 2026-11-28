import type { Request, Response } from "express";

import { getDashboard } from "../services/get-dashboard.js";

export async function showDashboard(_request: Request, response: Response) {
  try {
    const dashboard = await getDashboard();

    return response.status(200).json(dashboard);
  } catch (error) {
    console.error("Failed to calculate dashboard:", error);

    return response.status(500).json({
      error: {
        code: "INTERNAL_ERROR",
        message: "Não foi possível calcular os indicadores.",
      },
    });
  }
}
