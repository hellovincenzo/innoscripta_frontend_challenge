import { ExternalLink } from "lucide-react"

import { Tag } from "@/components/common"
import { ArticleMeta, BackButton, ShareButton } from "@/components/molecules"
import { RelatedArticles } from "@/components/organisms/related-articles"
import { buttonVariants } from "@/components/ui/button"
import type { Article } from "@/types"

type ArticleDetailProps = {
  article: Article
  related: Article[]
}

/** Article detail view: hero image, metadata, body, share and related links. */
export function ArticleDetail({ article, related }: ArticleDetailProps) {
  return (
    <article className="mx-auto flex w-full max-w-3xl flex-col gap-8">
      <BackButton />

      <header className="flex flex-col gap-4">
        <Tag className="w-fit">{article.category}</Tag>
        <h1 className="font-heading text-3xl leading-[1.05] uppercase sm:text-4xl md:text-5xl">
          {article.title}
        </h1>

        <div className="flex flex-wrap items-center justify-between gap-4 border-y border-border py-3">
          <ArticleMeta article={article} className="text-sm" />
          <ShareButton title={article.title} url={article.url} />
        </div>
      </header>

      {article.image ? (
        // eslint-disable-next-line @next/next/no-img-element -- provider images come from arbitrary hosts
        <img
          src={article.image}
          alt={article.title}
          className="aspect-video w-full rounded-lg object-cover"
        />
      ) : null}

      {article.description ? (
        <p className="max-w-2xl text-lg leading-relaxed text-foreground/90">
          {article.description}
        </p>
      ) : null}

      <a
        href={article.url}
        target="_blank"
        rel="noopener noreferrer"
        className={buttonVariants({ variant: "default", size: "lg" })}
      >
        Read full article
        <ExternalLink />
      </a>

      <RelatedArticles articles={related} />
    </article>
  )
}
