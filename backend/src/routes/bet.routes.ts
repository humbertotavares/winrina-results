import { Router } from "express";

import { createBet, listBets } from "../controllers/bet.controller.js";
import { requireAuth } from "../middleware/auth.middleware.js";

export const betRouter = Router();

betRouter.get("/", listBets);
betRouter.post("/", requireAuth, createBet);
