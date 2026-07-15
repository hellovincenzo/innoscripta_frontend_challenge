import Link from "next/link"

import { Tag } from "@/components/common"
import type { Article } from "@/types"
import { articleHref } from "@/lib/navigation"
import { cn, focusRing } from "@/lib/utils"
import { formatArticleDate } from "@/utils"

type ArticleCardVariant = "default" | "featured" | "compact"

type ArticleCardProps = {
  article: Article
  variant?: ArticleCardVariant
  className?: string
}

function ArticleImage({
  src,
  alt,
  className,
}: {
  src: string | null
  alt: string
  className?: string
}) {
  if (!src) {
    return (
      <div
        className={cn(
          "flex items-center justify-center bg-muted text-muted-foreground",
          className
        )}
        aria-hidden
      >
        <span className="font-heading text-2xl uppercase opacity-40">News</span>
      </div>
    )
  }
  return (
    // eslint-disable-next-line @next/next/no-img-element -- provider images come from arbitrary hosts; next/image would need per-domain config
    <img
      src={src}
      alt={alt}
      loading="lazy"
      className={cn("object-cover", className)}
    />
  )
}

function Meta({ article }: { article: Article }) {
  return (
    <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-muted-foreground">
      <span className="font-medium text-foreground">{article.source.name}</span>
      {article.author ? <span>· {article.author}</span> : null}
      <span aria-hidden>·</span>
      <time dateTime={article.publishedAt}>
        {formatArticleDate(article.publishedAt)}
      </time>
    </div>
  )
}

/** Reusable article card. `featured` is image-forward, `compact` is a row. */
export function ArticleCard({
  article,
  variant = "default",
  className,
}: ArticleCardProps) {
  const href = articleHref(article.id)

  if (variant === "compact") {
    return (
      <Link
        href={href}
        className={cn(
          "group flex gap-3 rounded-md border-b border-border py-3 last:border-0",
          focusRing,
          className
        )}
      >
        <ArticleImage
          src={article.image}
          alt=""
          className="size-16 shrink-0 rounded-md"
        />
        <div className="flex min-w-0 flex-col gap-1">
          <Tag variant="outline" className="w-fit">
            {article.category}
          </Tag>
          <h3 className="line-clamp-2 text-sm leading-snug font-semibold group-hover:underline">
            {article.title}
          </h3>
          <Meta article={article} />
        </div>
      </Link>
    )
  }

  if (variant === "featured") {
    return (
      <Link
        href={href}
        className={cn(
          "group relative flex min-h-64 flex-col justify-end overflow-hidden rounded-lg",
          focusRing,
          className
        )}
      >
        <ArticleImage
          src={article.image}
          alt={article.title}
          className="absolute inset-0 size-full transition-transform duration-300 group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
        <div className="relative flex flex-col gap-2 p-5 text-white">
          <Tag className="w-fit">{article.category}</Tag>
          <h3 className="line-clamp-3 font-heading text-xl leading-tight uppercase sm:text-2xl">
            {article.title}
          </h3>
          <div className="text-xs text-white/80">
            {article.source.name} · {formatArticleDate(article.publishedAt)}
          </div>
        </div>
      </Link>
    )
  }

  return (
    <Link
      href={href}
      className={cn(
        "group flex flex-col gap-3 rounded-md",
        focusRing,
        className
      )}
    >
      <ArticleImage
        src={article.image}
        alt={article.title}
        className="aspect-video w-full rounded-lg"
      />
      <div className="flex flex-col gap-2">
        <Tag variant="outline" className="w-fit">
          {article.category}
        </Tag>
        <h3 className="line-clamp-2 text-base leading-snug font-semibold group-hover:underline">
          {article.title}
        </h3>
        {article.description ? (
          <p className="line-clamp-2 text-sm text-muted-foreground">
            {article.description}
          </p>
        ) : null}
        <Meta article={article} />
      </div>
    </Link>
  )
}
