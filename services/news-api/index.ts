import type { Article } from "@/types"

import { DEFAULT_PAGE_SIZE, PROVIDER_CONFIG } from "../config"
import { createProviderClient } from "../create-provider-client"
import type { ArticleQuery, NewsProvider } from "../types"
import { mapNewsApiArticle } from "./mapper"
import type { NewsApiResponse } from "./types"

/** NewsAPI provider. Uses the /everything endpoint and maps keyword + date. */
export const newsApiProvider: NewsProvider = {
  id: "newsapi",
  name: "NewsAPI",

  async fetchArticles(query: ArticleQuery): Promise<Article[]> {
    const client = createProviderClient({
      baseURL: PROVIDER_CONFIG.newsApi.baseURL,
      apiKey: PROVIDER_CONFIG.newsApi.apiKey,
      keyParam: "apiKey",
      providerName: "NewsAPI",
    })

    const category = query.category ?? "general"
    const { data } = await client.get<NewsApiResponse>("/everything", {
      params: {
        q: query.keyword || category,
        from: query.fromDate,
        page: query.page ?? 1,
        pageSize: query.pageSize ?? DEFAULT_PAGE_SIZE,
        sortBy: "publishedAt",
        language: "en",
      },
    })

    return data.articles.map((article) => mapNewsApiArticle(article, category))
  },
}
