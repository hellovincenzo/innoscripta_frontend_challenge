/**
 * Provider endpoints and API keys. Keys are read from `NEXT_PUBLIC_*` env vars
 * because this is a browser-only client. Missing keys surface at call time as
 * an {@link ApiError} rather than crashing the module.
 */
export const PROVIDER_CONFIG = {
  newsApi: {
    baseURL: "https://newsapi.org/v2",
    apiKey: process.env.NEXT_PUBLIC_NEWSAPI_KEY,
  },
  guardian: {
    baseURL: "https://content.guardianapis.com",
    apiKey: process.env.NEXT_PUBLIC_GUARDIAN_KEY,
  },
  nyt: {
    baseURL: "https://api.nytimes.com/svc/search/v2",
    apiKey: process.env.NEXT_PUBLIC_NYT_KEY,
  },
} as const

export const DEFAULT_PAGE_SIZE = 20

/** Number of providers that have an API key configured. */
export function configuredProviderCount(): number {
  return Object.values(PROVIDER_CONFIG).filter((provider) => provider.apiKey)
    .length
}

/** True when at least one provider key is set; false means no `.env` configured. */
export function hasConfiguredProvider(): boolean {
  return configuredProviderCount() > 0
}
