import type { Article } from "@/types"

import { ApiError } from "@/api"

import { guardianProvider } from "./guardian"
import { newsApiProvider } from "./news-api"
import { nytProvider } from "./nyt"
import type { ArticleQuery, NewsProvider } from "./types"

export const NEWS_PROVIDERS: NewsProvider[] = [
  newsApiProvider,
  guardianProvider,
  nytProvider,
]

export interface ProviderError {
  providerId: string
  message: string
}

export interface AggregatedArticles {
  articles: Article[]
  /** Providers that failed; the feed still renders with the rest. */
  errors: ProviderError[]
}

function byNewestFirst(a: Article, b: Article): number {
  return new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
}

/**
 * Fetches from every provider concurrently and merges the results. A failing
 * provider is reported in `errors` but never blocks the others, so the feed
 * degrades gracefully instead of failing whole.
 */
export async function getAggregatedArticles(
  query: ArticleQuery,
  providers: NewsProvider[] = NEWS_PROVIDERS
): Promise<AggregatedArticles> {
  const settled = await Promise.allSettled(
    providers.map((provider) => provider.fetchArticles(query))
  )

  const articles: Article[] = []
  const errors: ProviderError[] = []

  settled.forEach((result, index) => {
    const provider = providers[index]
    if (result.status === "fulfilled") {
      articles.push(...result.value)
    } else {
      const reason = result.reason
      errors.push({
        providerId: provider.id,
        message:
          reason instanceof ApiError || reason instanceof Error
            ? reason.message
            : "Unknown error",
      })
    }
  })

  return { articles: articles.sort(byNewestFirst), errors }
}
