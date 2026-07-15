"use client"

import { useMemo } from "react"

import { Container, EnvSetupNotice, ErrorState } from "@/components/common"
import { ArticleCardSkeleton } from "@/components/molecules"
import { ArticleGrid } from "@/components/organisms/article-grid"
import { FilterBar } from "@/components/organisms/filter-bar"
import { Hero } from "@/components/organisms/hero"
import { TrendingSection } from "@/components/organisms/trending-section"
import { CARD_GRID } from "@/lib/ui"
import { useArticles } from "@/hooks"
import { hasConfiguredProvider } from "@/services"
import type { Article } from "@/types"

type FeedSlices = {
  lead?: Article
  heroSecondary: Article[]
  featured: Article[]
  trending: Article[]
  latest: Article[]
}

function partition(articles: Article[]): FeedSlices {
  return {
    lead: articles[0],
    heroSecondary: articles.slice(1, 3),
    featured: articles.slice(3, 9),
    trending: articles.slice(9, 15),
    latest: articles.slice(15, 30),
  }
}

/** Homepage feed: fetches once, partitions into sections, handles all states. */
export function HomeFeed() {
  const { data, isLoading, isError, refetch } = useArticles()
  const articles = data?.articles ?? []
  const slices = useMemo(() => partition(data?.articles ?? []), [data])

  const allFailed = isError || (articles.length === 0 && !!data?.errors.length)

  if (!hasConfiguredProvider()) {
    return (
      <Container className="py-12">
        <EnvSetupNotice />
      </Container>
    )
  }

  return (
    <Container className="flex flex-col gap-12 py-8">
      <FilterBar />

      {isLoading ? (
        <FeedSkeleton />
      ) : allFailed ? (
        <ErrorState
          description="We couldn't load the news feed. Check your provider API keys and try again."
          onRetry={() => refetch()}
        />
      ) : articles.length === 0 ? (
        <ErrorState
          title="No articles found"
          description="Try a different category or search term."
        />
      ) : (
        <>
          {slices.lead ? (
            <Hero lead={slices.lead} secondary={slices.heroSecondary} />
          ) : null}

          {slices.featured.length > 0 ? (
            <ArticleGrid title="Featured News" articles={slices.featured} />
          ) : null}

          <div className="grid gap-12 lg:grid-cols-3">
            {slices.latest.length > 0 ? (
              <div className="lg:col-span-2">
                <ArticleGrid title="Latest Articles" articles={slices.latest} />
              </div>
            ) : null}
            {slices.trending.length > 0 ? (
              <TrendingSection articles={slices.trending} />
            ) : null}
          </div>
        </>
      )}
    </Container>
  )
}

function FeedSkeleton() {
  return (
    <div className="flex flex-col gap-12">
      <div className="grid gap-4 lg:grid-cols-3">
        <ArticleCardSkeleton className="lg:col-span-2" />
        <div className="grid gap-4">
          <ArticleCardSkeleton />
        </div>
      </div>
      <div className={CARD_GRID}>
        {Array.from({ length: 6 }).map((_, index) => (
          <ArticleCardSkeleton key={index} />
        ))}
      </div>
    </div>
  )
}
