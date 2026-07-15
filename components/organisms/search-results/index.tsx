"use client"

import { Search } from "lucide-react"

import { EmptyState, ErrorState } from "@/components/common"
import { ArticleCard, ArticleCardSkeleton } from "@/components/molecules"
import { useSearch } from "@/hooks"

/** Renders search results for a (debounced) keyword with all async states. */
export function SearchResults({ keyword }: { keyword: string }) {
  const trimmed = keyword.trim()
  const { data, isLoading, isError, refetch } = useSearch(trimmed)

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
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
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
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 6 }).map((_, index) => (
          <ArticleCardSkeleton key={index} />
        ))}
      </div>
    </div>
  )
}
