"use client"

import { useSources } from "@/hooks"
import { useFiltersStore } from "@/store"
import { FIELD_CONTROL } from "@/lib/ui"
import { cn } from "@/lib/utils"

/** Provider selector bound to the filters store. Empty value means all sources. */
export function SourceFilter({ className }: { className?: string }) {
  const { data: sources = [] } = useSources()
  const source = useFiltersStore((state) => state.source)
  const setSource = useFiltersStore((state) => state.setSource)

  return (
    <label className={cn("flex flex-col gap-1 text-sm", className)}>
      <span className="font-medium text-muted-foreground">Source</span>
      <select
        value={source ?? ""}
        onChange={(event) => setSource(event.target.value || null)}
        className={FIELD_CONTROL}
      >
        <option value="">All sources</option>
        {sources.map((option) => (
          <option key={option.id} value={option.id}>
            {option.name}
          </option>
        ))}
      </select>
    </label>
  )
}
