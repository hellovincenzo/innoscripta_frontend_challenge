import type { Article } from "@/types"

import type { NytArticle } from "./types"

const SOURCE = { id: "nyt", name: "The New York Times" } as const
const NYT_ASSET_BASE = "https://www.nytimes.com/"

/** Byline arrives as "By Jane Doe"; strip the prefix for a clean author. */
function cleanByline(byline: string | null | undefined): string | null {
  if (!byline) {
    return null
  }
  return byline.replace(/^By\s+/i, "").trim() || null
}

function resolveImage(raw: NytArticle): string | null {
  const media = raw.multimedia?.find((item) => item.url)
  if (!media) {
    return null
  }
  return media.url.startsWith("http")
    ? media.url
    : `${NYT_ASSET_BASE}${media.url}`
}

/** Normalizes one NYT article-search doc into the shared {@link Article}. */
export function mapNytArticle(raw: NytArticle): Article {
  return {
    id: `${SOURCE.id}:${raw._id}`,
    title: raw.headline.main,
    description: raw.abstract,
    image: resolveImage(raw),
    author: cleanByline(raw.byline?.original),
    source: SOURCE,
    category: raw.section_name ?? "General",
    publishedAt: raw.pub_date,
    url: raw.web_url,
  }
}
