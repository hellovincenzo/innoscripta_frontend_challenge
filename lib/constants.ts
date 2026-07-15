/** Categories offered in filters. Providers map these onto their own taxonomy. */
export const CATEGORIES = [
  "general",
  "world",
  "business",
  "technology",
  "science",
  "health",
  "sports",
  "entertainment",
] as const

export type Category = (typeof CATEGORIES)[number]
