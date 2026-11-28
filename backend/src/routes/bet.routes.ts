import { Router } from "express";
import multer from "multer";

import { changeBetResult, createBet, listBets } from "../controllers/bet.controller.js";
import { importBets } from "../controllers/import.controller.js";
import { requireAuth } from "../middleware/auth.middleware.js";

export const betRouter = Router();

const upload = multer({
  storage: multer.memoryStorage(),
  limits: {
    fileSize: 2 * 1024 * 1024,
  },
});

betRouter.get("/", listBets);

betRouter.post("/", requireAuth, createBet);

betRouter.post("/import", requireAuth, upload.single("file"), importBets);

betRouter.patch("/:id/result", requireAuth, changeBetResult);
