import { Router } from "express";

import authMiddleware from "../middleware/auth.middleware.js";

import { getNews, getFeed, search } from "../controllers/news.controller.js";

const router = Router();

router.use(authMiddleware);

router.get("/", getNews);
router.get("/feed", getFeed);
router.get("/search", search);

export default router;
