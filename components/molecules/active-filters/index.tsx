"use client"

import { X } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { useSources } from "@/hooks"
import { useFiltersStore } from "@/store"
import { cn, focusRing } from "@/lib/utils"

type Pill = { key: string; label: string; onRemove: () => void }

/** Shows removable pills for each active filter plus a Clear all action. */
export function ActiveFilters({ className }: { className?: string }) {
  const { data: sources = [] } = useSources()
  const {
    source,
    category,
    fromDate,
    setSource,
    setCategory,
    setFromDate,
    reset,
  } = useFiltersStore()

  const sourceName = sources.find((item) => item.id === source)?.name ?? source

  const pills: Pill[] = [
    source && {
      key: "source",
      label: sourceName!,
      onRemove: () => setSource(null),
    },
    category && {
      key: "category",
      label: category,
      onRemove: () => setCategory(null),
    },
    fromDate && {
      key: "date",
      label: `From ${fromDate}`,
      onRemove: () => setFromDate(null),
    },
  ].filter((pill): pill is Pill => Boolean(pill))

  if (pills.length === 0) {
    return null
  }

  return (
    <div className={cn("flex flex-wrap items-center gap-2", className)}>
      {pills.map((pill) => (
        <Badge key={pill.key} variant="secondary" className="gap-1 capitalize">
          {pill.label}
          <button
            type="button"
            aria-label={`Remove ${pill.label} filter`}
            onClick={pill.onRemove}
            className={cn(
              "rounded-full transition-opacity hover:opacity-70",
              focusRing
            )}
          >
            <X className="size-3" />
          </button>
        </Badge>
      ))}
      <button
        type="button"
        onClick={reset}
        className={cn(
          "rounded-sm text-sm font-medium text-muted-foreground underline-offset-4 hover:text-foreground hover:underline",
          focusRing
        )}
      >
        Clear filters
      </button>
    </div>
  )
}
