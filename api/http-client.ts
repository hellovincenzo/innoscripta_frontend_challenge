import axios, { AxiosError, type AxiosInstance } from "axios"

const DEFAULT_TIMEOUT = 10_000

/** Error thrown by every service so the UI has one shape to handle. */
export class ApiError extends Error {
  constructor(
    message: string,
    readonly status?: number
  ) {
    super(message)
    this.name = "ApiError"
  }
}

type HttpClientConfig = {
  baseURL: string
  /** Query params sent on every request, e.g. an API key. */
  params?: Record<string, string>
}

/**
 * Builds a preconfigured axios instance for one news provider. The response
 * interceptor normalizes failures into {@link ApiError} so services and the
 * UI never deal with provider-specific error shapes.
 */
export function createHttpClient({
  baseURL,
  params,
}: HttpClientConfig): AxiosInstance {
  const client = axios.create({ baseURL, params, timeout: DEFAULT_TIMEOUT })

  client.interceptors.response.use(
    (response) => response,
    (error: AxiosError<{ message?: string }>) => {
      const status = error.response?.status
      const message =
        error.response?.data?.message ??
        error.message ??
        "Unexpected network error"
      return Promise.reject(new ApiError(message, status))
    }
  )

  return client
}
