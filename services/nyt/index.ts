import type { Article } from "@/types"

import { PROVIDER_CONFIG } from "../config"
import { createProviderClient } from "../create-provider-client"
import type { ArticleQuery, NewsProvider } from "../types"
import { mapNytArticle } from "./mapper"
import type { NytResponse } from "./types"

/** Formats an ISO date as YYYYMMDD, which NYT's begin_date expects. */
function toNytDate(isoDate: string): string {
  return isoDate.slice(0, 10).replace(/-/g, "")
}

/** The New York Times provider. Uses the Article Search API. */
export const nytProvider: NewsProvider = {
  id: "nyt",
  name: "The New York Times",

  async fetchArticles(query: ArticleQuery): Promise<Article[]> {
    const client = createProviderClient({
      baseURL: PROVIDER_CONFIG.nyt.baseURL,
      apiKey: PROVIDER_CONFIG.nyt.apiKey,
      keyParam: "api-key",
      providerName: "The New York Times",
    })

    const { data } = await client.get<NytResponse>("/articlesearch.json", {
      params: {
        q: query.keyword,
        // NYT pages are zero-indexed and fixed at 10 results each.
        page: query.page ? query.page - 1 : 0,
        begin_date: query.fromDate ? toNytDate(query.fromDate) : undefined,
        fq: query.category ? `section_name:("${query.category}")` : undefined,
        sort: "newest",
      },
    })

    return data.response.docs.map(mapNytArticle)
  },
}
