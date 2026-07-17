import { z } from "zod";

import { NEWS_CATEGORIES } from "../constants/news.js";

const isoCountrySchema = z.string().trim().toLowerCase().length(2, "Country must be a 2-letter ISO code");
const languageSchema = z
  .string()
  .trim()
  .toLowerCase()
  .min(2, "Language must contain at least 2 characters")
  .max(5, "Language must contain at most 5 characters");

export const preferenceSchema = z
  .object({
    categories: z.array(z.enum(NEWS_CATEGORIES)).min(1, "Select at least one category").optional(),
    language: languageSchema.optional(),
    country: isoCountrySchema.optional(),
  })
  .refine((value) => Object.values(value).some((item) => item !== undefined), {
    message: "Provide at least one preference to update",
  });
