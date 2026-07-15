import { SectionHeading } from "@/components/common"
import { ArticleCard } from "@/components/molecules"
import type { Article } from "@/types"
import { CARD_GRID } from "@/lib/ui"

type ArticleGridProps = {
  title: string
  articles: Article[]
  action?: React.ReactNode
}

/** Titled responsive grid of standard article cards (Featured / Latest). */
export function ArticleGrid({ title, articles, action }: ArticleGridProps) {
  return (
    <section>
      <SectionHeading title={title} action={action} className="mb-6" />
      <div className={CARD_GRID}>
        {articles.map((article) => (
          <ArticleCard key={article.id} article={article} />
        ))}
      </div>
    </section>
  )
}
