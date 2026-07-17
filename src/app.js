import express from "express";
import helmet from "helmet";
import cors from "cors";
import morgan from "morgan";

import env from "./config/env.js";
import ApiError from "./utils/ApiError.js";
import authRoutes from "./routes/auth.routes.js";
import preferenceRoutes from "./routes/preference.routes.js";
import newsRoutes from "./routes/news.routes.js";

import errorHandler from "./middleware/error.middleware.js";

const app = express();

app.disable("x-powered-by");
app.set("trust proxy", 1);

app.use(helmet());

app.use(
  cors({
    origin: env.CORS_ORIGIN ? env.CORS_ORIGIN.split(",").map((origin) => origin.trim()) : true,
  })
);

app.use(express.json({ limit: "1mb" }));

app.use(express.urlencoded({ extended: true, limit: "1mb" }));

if (env.NODE_ENV !== "test") {
  app.use(morgan(env.NODE_ENV === "production" ? "combined" : "dev"));
}

app.get("/", (_req, res) => {
  res.json({
    success: true,
    message: "News Aggregator API",
  });
});

app.get("/health", (_req, res) => {
  res.json({
    success: true,
    message: "OK",
    data: {
      uptime: process.uptime(),
      timestamp: new Date().toISOString(),
    },
  });
});

app.use("/api/preferences", preferenceRoutes);
app.use("/api/news", newsRoutes);
app.use("/api/auth", authRoutes);

app.use((req, res, next) => {
  next(new ApiError(404, `Route ${req.originalUrl} not found`));
});

app.use(errorHandler);

export default app;
