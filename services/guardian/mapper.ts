import type { Article } from "@/types"

import type { GuardianArticle } from "./types"

const SOURCE = { id: "guardian", name: "The Guardian" } as const

const TAG_RE = /<[^>]*>/g

/** Normalizes one Guardian result into the shared {@link Article} model. */
export function mapGuardianArticle(raw: GuardianArticle): Article {
  return {
    id: `${SOURCE.id}:${raw.id}`,
    title: raw.webTitle,
    description: (raw.fields?.trailText ?? "").replace(TAG_RE, "").trim(),
    image: raw.fields?.thumbnail ?? null,
    author: raw.fields?.byline ?? null,
    source: SOURCE,
    category: raw.sectionName,
    publishedAt: raw.webPublicationDate,
    url: raw.webUrl,
  }
}
