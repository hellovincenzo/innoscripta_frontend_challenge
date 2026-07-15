"use client"

import { Check } from "lucide-react"

import { cn, focusRing } from "@/lib/utils"

type ToggleChipProps = {
  label: string
  selected: boolean
  onToggle: () => void
  className?: string
}

/** A selectable pill used for multi-select preference lists. */
export function ToggleChip({
  label,
  selected,
  onToggle,
  className,
}: ToggleChipProps) {
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-pressed={selected}
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-sm font-medium capitalize transition-colors",
        focusRing,
        selected
          ? "border-primary bg-primary text-primary-foreground"
          : "border-border text-muted-foreground hover:text-foreground",
        className
      )}
    >
      {selected ? <Check className="size-3.5" /> : null}
      {label}
    </button>
  )
}
