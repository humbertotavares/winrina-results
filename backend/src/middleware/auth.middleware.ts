import jwt from "jsonwebtoken";
import type { NextFunction, Request, Response } from "express";

export function requireAuth(request: Request, response: Response, next: NextFunction) {
  const authorization = request.headers.authorization;

  if (!authorization?.startsWith("Bearer ")) {
    return response.status(401).json({
      error: {
        code: "UNAUTHORIZED",
        message: "Autenticação obrigatória.",
      },
    });
  }

  const token = authorization.slice(7);
  const jwtSecret = process.env.JWT_SECRET;

  if (!jwtSecret) {
    throw new Error("JWT_SECRET não está definida.");
  }

  try {
    jwt.verify(token, jwtSecret);
    next();
  } catch {
    return response.status(401).json({
      error: {
        code: "UNAUTHORIZED",
        message: "Token inválido ou expirado.",
      },
    });
  }
}
