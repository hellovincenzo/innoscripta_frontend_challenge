"use client"

import { useCategories } from "@/hooks"
import { useFiltersStore } from "@/store"
import { cn, focusRing } from "@/lib/utils"

/** Horizontal, scrollable category selector bound to the filters store. */
export function CategoryFilter({ className }: { className?: string }) {
  const { data: categories = [] } = useCategories()
  const active = useFiltersStore((state) => state.category)
  const setCategory = useFiltersStore((state) => state.setCategory)

  return (
    <div
      className={cn(
        "flex [scrollbar-width:none] gap-2 overflow-x-auto pb-1",
        className
      )}
    >
      <CategoryChip
        label="All"
        active={active === null}
        onClick={() => setCategory(null)}
      />
      {categories.map((category) => (
        <CategoryChip
          key={category}
          label={category}
          active={active === category}
          onClick={() => setCategory(category)}
        />
      ))}
    </div>
  )
}

function CategoryChip({
  label,
  active,
  onClick,
}: {
  label: string
  active: boolean
  onClick: () => void
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={cn(
        "shrink-0 rounded-full border px-3 py-1 text-sm font-medium capitalize transition-colors",
        focusRing,
        active
          ? "border-primary bg-primary text-primary-foreground"
          : "border-border text-muted-foreground hover:text-foreground"
      )}
    >
      {label}
    </button>
  )
}
