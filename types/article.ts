/**
 * Provider-agnostic article model. Every news service normalizes its own
 * response into this shape so the UI never depends on a specific provider.
 */
export interface Article {
  /** Stable unique id, namespaced by source to avoid cross-provider collisions. */
  id: string
  title: string
  description: string
  /** Absolute image URL, or null when the provider gives none. */
  image: string | null
  author: string | null
  source: NewsSource
  category: string
  /** ISO 8601 publication timestamp. */
  publishedAt: string
  /** Canonical link to the original article. */
  url: string
}

/** Identifies which provider an article came from. */
export interface NewsSource {
  id: string
  name: string
}
