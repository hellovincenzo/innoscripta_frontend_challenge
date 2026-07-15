"use client"

import { Search } from "lucide-react"

import { EmptyState, EnvSetupNotice, ErrorState } from "@/components/common"
import { ArticleCard, ArticleCardSkeleton } from "@/components/molecules"
import { useSearch } from "@/hooks"
import { hasConfiguredProvider } from "@/services"
import { CARD_GRID } from "@/lib/ui"

/** Renders search results for a (debounced) keyword with all async states. */
export function SearchResults({ keyword }: { keyword: string }) {
  const trimmed = keyword.trim()
  const { data, isLoading, isError, refetch } = useSearch(trimmed)

  if (!hasConfiguredProvider()) {
    return <EnvSetupNotice />
  }

  if (!trimmed) {
    return (
      <EmptyState
        icon={Search}
        title="Search the news"
        description="Enter a keyword to search across all providers."
      />
    )
  }

  if (isLoading) {
    return <ResultsSkeleton />
  }

  const articles = data?.articles ?? []
  const allFailed = isError || (articles.length === 0 && !!data?.errors.length)

  if (allFailed) {
    return (
      <ErrorState
        description="We couldn't run your search. Please try again."
        onRetry={() => refetch()}
      />
    )
  }

  if (articles.length === 0) {
    return (
      <EmptyState
        icon={Search}
        title="No results found"
        description={`Nothing matched “${trimmed}”. Try a different keyword.`}
      />
    )
  }

  return (
    <section aria-label="Search results">
      <p
        className="mb-6 text-sm text-muted-foreground"
        role="status"
        aria-live="polite"
      >
        {articles.length} result{articles.length === 1 ? "" : "s"} for{" "}
        <span className="font-medium text-foreground">“{trimmed}”</span>
      </p>
      <div className={CARD_GRID}>
        {articles.map((article) => (
          <ArticleCard key={article.id} article={article} />
        ))}
      </div>
    </section>
  )
}

function ResultsSkeleton() {
  return (
    <div aria-busy="true">
      <p className="sr-only" role="status">
        Searching…
      </p>
      <div className={CARD_GRID}>
        {Array.from({ length: 6 }).map((_, index) => (
          <ArticleCardSkeleton key={index} />
        ))}
      </div>
    </div>
  )
}
