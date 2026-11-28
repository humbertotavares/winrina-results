import { Router } from "express";

import { createBet } from "../controllers/bet.controller.js";
import { requireAuth } from "../middleware/auth.middleware.js";

export const betRouter = Router();

betRouter.post("/", requireAuth, createBet);
