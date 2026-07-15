import type { Article } from "@/types"

import { DEFAULT_PAGE_SIZE, PROVIDER_CONFIG } from "../config"
import { createProviderClient } from "../create-provider-client"
import type { ArticleQuery, NewsProvider } from "../types"
import { mapGuardianArticle } from "./mapper"
import type { GuardianResponse } from "./types"

/** The Guardian provider. Uses the /search endpoint with byline + thumbnail. */
export const guardianProvider: NewsProvider = {
  id: "guardian",
  name: "The Guardian",

  async fetchArticles(query: ArticleQuery): Promise<Article[]> {
    const client = createProviderClient({
      baseURL: PROVIDER_CONFIG.guardian.baseURL,
      apiKey: PROVIDER_CONFIG.guardian.apiKey,
      keyParam: "api-key",
      providerName: "The Guardian",
    })

    const { data } = await client.get<GuardianResponse>("/search", {
      params: {
        q: query.keyword,
        section: query.category,
        "from-date": query.fromDate,
        page: query.page ?? 1,
        "page-size": query.pageSize ?? DEFAULT_PAGE_SIZE,
        "show-fields": "thumbnail,trailText,byline",
        "order-by": "newest",
      },
    })

    return data.response.results.map(mapGuardianArticle)
  },
}
