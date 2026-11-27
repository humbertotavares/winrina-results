import type { Request, Response } from "express";

import { authenticateAdmin } from "../services/authenticate-admin.js";

export async function login(request: Request, response: Response) {
  const { email, password } = request.body;

  if (typeof email !== "string" || typeof password !== "string" || !email.trim() || !password) {
    return response.status(400).json({
      error: {
        code: "VALIDATION_ERROR",
        message: "E-mail e senha são obrigatórios.",
      },
    });
  }

  const token = await authenticateAdmin(email.trim(), password);

  if (!token) {
    return response.status(401).json({
      error: {
        code: "INVALID_CREDENTIALS",
        message: "Credenciais inválidas.",
      },
    });
  }

  return response.status(200).json({
    token,
  });
}
