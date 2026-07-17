import Preference from "../models/preference.model.js";
import { getTopHeadlines, searchNews } from "../service/news.service.js";

import asyncHandler from "../utils/asyncHandler.js";
import { searchQuerySchema, topHeadlinesQuerySchema } from "../validators/news.validator.js";

export const getNews = asyncHandler(async (req, res) => {
  const { category, country, language, page, pageSize } = topHeadlinesQuerySchema.parse(req.query);

  const articles = await getTopHeadlines({
    category,
    country,
    language,
    page,
    pageSize,
  });

  res.json({
    success: true,
    data: articles,
  });
});

export const getFeed = asyncHandler(async (req, res) => {
  const preference = await Preference.findOne({
    userId: req.user.id,
  });

  if (!preference) {
    return res.status(404).json({
      success: false,
      message: "Preferences not found",
    });
  }

  const responses = await Promise.all(
    preference.categories.map((category) =>
      getTopHeadlines({
        category,
        country: preference.country,
        language: preference.language,
      })
    )
  );

  const articles = responses.flat();

  articles.sort((a, b) => new Date(b.publishedAt) - new Date(a.publishedAt));

  res.json({
    success: true,
    total: articles.length,
    data: articles,
  });
});

export const search = asyncHandler(async (req, res) => {
  const { q, language, page, pageSize } = searchQuerySchema.parse(req.query);

  const articles = await searchNews({
    query: q,
    language,
    page,
    pageSize,
  });

  res.json({
    success: true,
    data: articles,
  });
});
