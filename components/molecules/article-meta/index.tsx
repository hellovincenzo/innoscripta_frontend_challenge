import type { Article } from "@/types"
import { cn } from "@/lib/utils"
import { formatArticleDate } from "@/utils"

type ArticleMetaProps = {
  article: Pick<Article, "source" | "author" | "publishedAt">
  className?: string
}

/** Source · author · date line shared by article cards and the detail view. */
export function ArticleMeta({ article, className }: ArticleMetaProps) {
  return (
    <div
      className={cn(
        "flex flex-wrap items-center gap-x-2 gap-y-0.5 text-muted-foreground",
        className
      )}
    >
      <span className="font-medium text-foreground">{article.source.name}</span>
      {article.author ? <span>· {article.author}</span> : null}
      <span aria-hidden>·</span>
      <time dateTime={article.publishedAt}>
        {formatArticleDate(article.publishedAt)}
      </time>
    </div>
  )
}
