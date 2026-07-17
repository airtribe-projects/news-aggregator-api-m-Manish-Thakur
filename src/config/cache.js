import NodeCache from "node-cache";

const cache = new NodeCache({
  stdTTL: 600,
  checkperiod: 120,
  useClones: false,
});

export const getCache = (key) => {
  return cache.get(key);
};

export const setCache = (key, value, options = {}) => {
  const { ttl } = options;
  return ttl ? cache.set(key, value, ttl) : cache.set(key, value);
};

export const delCache = (key) => {
  return cache.del(key);
};

export const hasCache = (key) => {
  return cache.has(key);
};

export const flushCache = () => {
  return cache.flushAll();
};
