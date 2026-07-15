"use client"

import { useFiltersStore } from "@/store"
import { FIELD_CONTROL } from "@/lib/ui"
import { cn } from "@/lib/utils"

/** "From date" lower bound bound to the filters store. Uses the native picker. */
export function DatePicker({ className }: { className?: string }) {
  const fromDate = useFiltersStore((state) => state.fromDate)
  const setFromDate = useFiltersStore((state) => state.setFromDate)

  // ponytail: native <input type="date"> over a picker lib — accessible, zero deps.
  return (
    <label className={cn("flex flex-col gap-1 text-sm", className)}>
      <span className="font-medium text-muted-foreground">From date</span>
      <input
        type="date"
        value={fromDate ?? ""}
        max={new Date().toISOString().slice(0, 10)}
        onChange={(event) => setFromDate(event.target.value || null)}
        className={FIELD_CONTROL}
      />
    </label>
  )
}
