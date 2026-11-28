import { Router } from "express";

import { showDashboard } from "../controllers/dashboard.controller.js";

export const dashboardRouter = Router();

dashboardRouter.get("/", showDashboard);
