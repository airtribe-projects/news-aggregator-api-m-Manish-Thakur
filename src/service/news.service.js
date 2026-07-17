import axios from "axios";

import {
  DEFAULT_NEWS_PAGE_SIZE,
  NEWS_CACHE_TTL_SECONDS,
} from "../constants/news.js";
import { getCache, setCache } from "../config/cache.js";
import env from "../config/env.js";
import ApiError from "../utils/ApiError.js";

const client = axios.create({
  baseURL: env.NEWS_API_URL,
  headers: {
    "X-Api-Key": env.NEWS_API_KEY,
  },
});

const getArticles = (response) => response?.data?.articles || [];

export const getTopHeadlines = async ({
  category,
  country,
  language,
  page = 1,
  pageSize = DEFAULT_NEWS_PAGE_SIZE,
}) => {
  const cacheKey = `news:${category}:${country}:${language}:${page}:${pageSize}`;

  const cached = getCache(cacheKey);

  if (cached) {
    return cached;
  }

  try {
    const response = await client.get("/top-headlines", {
      params: {
        category,
        country,
        language,
        page,
        pageSize,
      },
    });

    const articles = getArticles(response);

    setCache(cacheKey, articles, { ttl: NEWS_CACHE_TTL_SECONDS });

    return articles;
  } catch (_error) {
    throw new ApiError(502, "Failed to fetch top headlines from the news provider");
  }
};

export const searchNews = async ({
  query,
  language,
  page = 1,
  pageSize = DEFAULT_NEWS_PAGE_SIZE,
}) => {
  const cacheKey = `search:${query}:${language}:${page}:${pageSize}`;

  const cached = getCache(cacheKey);

  if (cached) {
    return cached;
  }

  try {
    const response = await client.get("/everything", {
      params: {
        q: query,
        language,
        page,
        pageSize,
        sortBy: "publishedAt",
      },
    });

    const articles = getArticles(response);

    setCache(cacheKey, articles, { ttl: NEWS_CACHE_TTL_SECONDS });

    return articles;
  } catch (_error) {
    throw new ApiError(502, "Failed to search news from the news provider");
  }
};
