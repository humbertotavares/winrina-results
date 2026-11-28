import cors from "cors";
import express from "express";

import { database } from "./config/database.js";
import { authRouter } from "./routes/auth.routes.js";
import { betRouter } from "./routes/bet.routes.js";
import { dashboardRouter } from "./routes/dashboard.routes.js";

export const app = express();

app.use(cors());
app.use(express.json());
app.use("/dashboard", dashboardRouter);

app.get("/health", async (_request, response) => {
  try {
    await database.query("SELECT 1");

    return response.status(200).json({
      api: "ok",
      database: "ok",
    });
  } catch (error) {
    console.error("Database health check failed:", error);

    return response.status(503).json({
      error: {
        code: "DATABASE_UNAVAILABLE",
        message: "Não foi possível acessar o banco de dados.",
      },
    });
  }
});

app.use("/auth", authRouter);
app.use("/bets", betRouter);
