import publicApiClient from "./apiClient";

// Public Portfolios API (no auth required)
export const getPublicPortfolios = (filters = {}) => {
  const params = new URLSearchParams(filters);
  return publicApiClient.get(`/portfolios?${params}`).then((res) => res.data);
};

export const getPublicPortfolioBySlug = (slug) =>
  publicApiClient.get(`/portfolios/${slug}`).then((res) => res.data);
