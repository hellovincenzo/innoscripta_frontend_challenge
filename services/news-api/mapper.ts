import type { Article } from "@/types"

import type { NewsApiArticle } from "./types"

const SOURCE = { id: "newsapi", name: "NewsAPI" } as const

/** Normalizes one NewsAPI article into the shared {@link Article} model. */
export function mapNewsApiArticle(
  raw: NewsApiArticle,
  category: string
): Article {
  return {
    id: `${SOURCE.id}:${raw.url}`,
    title: raw.title,
    description: raw.description ?? "",
    image: raw.urlToImage,
    author: raw.author,
    source: SOURCE,
    category,
    publishedAt: raw.publishedAt,
    url: raw.url,
  }
}
