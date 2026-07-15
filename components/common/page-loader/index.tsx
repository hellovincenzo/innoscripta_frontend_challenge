import { Spinner } from "@/components/ui/spinner"
import { cn } from "@/lib/utils"

type PageLoaderProps = {
  label?: string
  className?: string
}

/** Centered loading indicator for full-page or section-level pending states. */
export function PageLoader({ label = "Loading", className }: PageLoaderProps) {
  return (
    <div className={cn("flex min-h-64 items-center justify-center", className)}>
      <Spinner label={label} className="size-6" />
    </div>
  )
}
