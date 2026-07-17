import { z } from "zod";

import {
  DEFAULT_NEWS_COUNTRY,
  DEFAULT_NEWS_LANGUAGE,
  DEFAULT_NEWS_PAGE,
  DEFAULT_NEWS_PAGE_SIZE,
  NEWS_CATEGORIES,
} from "../constants/news.js";

const countrySchema = z.string().trim().toLowerCase().length(2, "Country must be a 2-letter ISO code");
const languageSchema = z
  .string()
  .trim()
  .toLowerCase()
  .min(2, "Language must contain at least 2 characters")
  .max(5, "Language must contain at most 5 characters");

export const topHeadlinesQuerySchema = z.object({
  category: z.enum(NEWS_CATEGORIES).default("general"),
  country: countrySchema.default(DEFAULT_NEWS_COUNTRY),
  language: languageSchema.default(DEFAULT_NEWS_LANGUAGE),
  page: z.coerce.number().int().min(1).default(DEFAULT_NEWS_PAGE),
  pageSize: z.coerce.number().int().min(1).max(100).default(DEFAULT_NEWS_PAGE_SIZE),
});

export const searchQuerySchema = z.object({
  q: z.string().trim().min(1, "Search query is required"),
  language: languageSchema.default(DEFAULT_NEWS_LANGUAGE),
  page: z.coerce.number().int().min(1).default(DEFAULT_NEWS_PAGE),
  pageSize: z.coerce.number().int().min(1).max(100).default(DEFAULT_NEWS_PAGE_SIZE),
});
