import { SectionHeading } from "@/components/common"
import { ArticleCard } from "@/components/molecules"
import type { Article } from "@/types"

/** Sidebar/section of related stories shown on the article detail page. */
export function RelatedArticles({ articles }: { articles: Article[] }) {
  if (articles.length === 0) {
    return null
  }

  return (
    <section aria-label="Related articles">
      <SectionHeading title="Related Articles" as="h2" className="mb-4" />
      <div className="flex flex-col">
        {articles.map((article) => (
          <ArticleCard key={article.id} article={article} variant="compact" />
        ))}
      </div>
    </section>
  )
}
