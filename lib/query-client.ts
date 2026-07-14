import { QueryClient } from "@tanstack/react-query"

const ONE_MINUTE = 60 * 1000

/**
 * Creates a QueryClient with defaults tuned for a read-heavy news feed:
 * data stays fresh briefly and retries are capped so failing providers
 * surface an error state quickly instead of hanging the UI.
 */
export function createQueryClient(): QueryClient {
  return new QueryClient({
    defaultOptions: {
      queries: {
        staleTime: ONE_MINUTE,
        gcTime: 5 * ONE_MINUTE,
        retry: 1,
        refetchOnWindowFocus: false,
      },
    },
  })
}
