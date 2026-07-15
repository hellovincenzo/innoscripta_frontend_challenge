import { SectionHeading } from "@/components/common"
import { ArticleCard } from "@/components/molecules"
import type { Article } from "@/types"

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
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {articles.map((article) => (
          <ArticleCard key={article.id} article={article} />
        ))}
      </div>
    </section>
  )
}
