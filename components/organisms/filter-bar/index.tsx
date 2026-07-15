"use client"

import {
  ActiveFilters,
  CategoryFilter,
  DatePicker,
  SourceFilter,
} from "@/components/molecules"
import { cn } from "@/lib/utils"

/** Feed filter controls: source, category, date, and active-filter pills. */
export function FilterBar({ className }: { className?: string }) {
  return (
    <div className={cn("flex flex-col gap-4", className)}>
      <CategoryFilter />
      <div className="flex flex-wrap items-end gap-4">
        <SourceFilter className="w-44" />
        <DatePicker />
      </div>
      <ActiveFilters />
    </div>
  )
}
