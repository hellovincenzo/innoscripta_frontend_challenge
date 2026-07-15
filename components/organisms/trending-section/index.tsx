import { SectionHeading } from "@/components/common"
import { ArticleCard } from "@/components/molecules"
import type { Article } from "@/types"

type TrendingSectionProps = {
  articles: Article[]
  title?: string
}

/** Compact, scannable list of trending stories. */
export function TrendingSection({
  articles,
  title = "Trending",
}: TrendingSectionProps) {
  return (
    <section aria-label={title}>
      <SectionHeading title={title} className="mb-4" />
      <div className="flex flex-col">
        {articles.map((article) => (
          <ArticleCard key={article.id} article={article} variant="compact" />
        ))}
      </div>
    </section>
  )
}
