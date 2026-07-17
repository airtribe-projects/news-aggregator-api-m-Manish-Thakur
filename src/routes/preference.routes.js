import { Router } from "express";

import authMiddleware from "../middleware/auth.middleware.js";

import { getPreferences, updatePreferences } from "../controllers/preference.controller.js";

const router = Router();

router.use(authMiddleware);

router.get("/", getPreferences);

router.put("/", updatePreferences);

export default router;
