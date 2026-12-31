import publicApiClient from "./apiClient";

// Simple in-memory cache for nav links (30 second TTL for faster updates during development)
let navLinksCache = null;
let navLinksCacheTime = 0;
const CACHE_TTL = 30 * 1000; // 30 seconds

// Public NavLinks API (no auth required)
export const getPublicNavLinks = async (filters = {}) => {
  const now = Date.now();
  const cacheKey = JSON.stringify(filters);

  // Return cached data if still valid
  if (navLinksCache && navLinksCacheTime && (now - navLinksCacheTime) < CACHE_TTL) {
    return navLinksCache;
  }

  const params = new URLSearchParams(filters);
  const data = await publicApiClient.get(`/navlinks?${params}`).then((res) => res.data);

  // Update cache
  navLinksCache = data;
  navLinksCacheTime = now;

  return data;
};

// Public Portfolios API (no auth required)
export const getPublicPortfolios = (filters = {}) => {
  const params = new URLSearchParams(filters);
  return publicApiClient.get(`/portfolios?${params}`).then((res) => res.data);
};

export const getPublicPortfolioBySlug = (slug) =>
  publicApiClient.get(`/portfolios/${slug}`).then((res) => res.data);
