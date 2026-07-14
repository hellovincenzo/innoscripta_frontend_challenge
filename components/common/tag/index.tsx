import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

const tagVariants = cva(
  "inline-flex items-center rounded-none px-2 py-0.5 text-xs font-semibold tracking-wide uppercase",
  {
    variants: {
      variant: {
        solid: "bg-primary text-primary-foreground",
        outline: "border border-border bg-card text-foreground",
      },
    },
    defaultVariants: {
      variant: "solid",
    },
  }
)

type TagProps = React.ComponentProps<"span"> & VariantProps<typeof tagVariants>

/** Boxy category label, e.g. the "CHAMPIONS LEAGUE" markers in the feed. */
export function Tag({ className, variant, ...props }: TagProps) {
  return <span className={cn(tagVariants({ variant, className }))} {...props} />
}

export { tagVariants }
