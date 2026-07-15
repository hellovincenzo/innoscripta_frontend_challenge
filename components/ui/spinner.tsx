import { Loader2 } from "lucide-react"

import { cn } from "@/lib/utils"

type SpinnerProps = React.ComponentProps<typeof Loader2> & {
  label?: string
}

/** Accessible loading indicator. Announces `label` to assistive tech. */
function Spinner({ className, label = "Loading", ...props }: SpinnerProps) {
  return (
    <span role="status" aria-live="polite" className="inline-flex">
      <Loader2
        aria-hidden
        className={cn("size-4 animate-spin text-muted-foreground", className)}
        {...props}
      />
      <span className="sr-only">{label}</span>
    </span>
  )
}

export { Spinner }
