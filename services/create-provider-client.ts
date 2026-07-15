import type { AxiosInstance } from "axios"

import { ApiError, createHttpClient } from "@/api"

type ProviderClientConfig = {
  baseURL: string
  apiKey: string | undefined
  /** Query-param name the provider expects for its key, e.g. "api-key". */
  keyParam: string
  providerName: string
}

/**
 * Lazily builds a provider's axios client, failing fast with a clear
 * {@link ApiError} when the API key is not configured.
 */
export function createProviderClient({
  baseURL,
  apiKey,
  keyParam,
  providerName,
}: ProviderClientConfig): AxiosInstance {
  if (!apiKey) {
    throw new ApiError(`${providerName} API key is not configured.`)
  }

  return createHttpClient({ baseURL, params: { [keyParam]: apiKey } })
}
