import { ArticleCard } from "@/components/molecules"
import type { Article } from "@/types"

type HeroProps = {
  lead: Article
  secondary?: Article[]
}

/** Editorial masthead: one large lead story beside up to two supporting ones. */
export function Hero({ lead, secondary = [] }: HeroProps) {
  return (
    <section aria-label="Featured story" className="grid gap-4 lg:grid-cols-3">
      <ArticleCard
        article={lead}
        variant="featured"
        className="min-h-72 sm:min-h-96 lg:col-span-2 lg:min-h-104"
      />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
        {secondary.slice(0, 2).map((article) => (
          <ArticleCard
            key={article.id}
            article={article}
            variant="featured"
            className="min-h-56 lg:min-h-0"
          />
        ))}
      </div>
    </section>
  )
}
