import { Skeleton } from "@/components/ui/skeleton"
import { cn } from "@/lib/utils"

type ArticleCardSkeletonProps = {
  variant?: "default" | "compact"
  className?: string
}

/** Loading placeholder mirroring {@link ArticleCard} layout. */
export function ArticleCardSkeleton({
  variant = "default",
  className,
}: ArticleCardSkeletonProps) {
  if (variant === "compact") {
    return (
      <div className={cn("flex gap-3 py-3", className)}>
        <Skeleton className="size-16 shrink-0" />
        <div className="flex flex-1 flex-col gap-2">
          <Skeleton className="h-3 w-16" />
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-3 w-24" />
        </div>
      </div>
    )
  }

  return (
    <div className={cn("flex flex-col gap-3", className)}>
      <Skeleton className="aspect-video w-full" />
      <Skeleton className="h-3 w-16" />
      <Skeleton className="h-5 w-full" />
      <Skeleton className="h-3 w-24" />
    </div>
  )
}
