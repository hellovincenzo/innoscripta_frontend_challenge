import { cn } from "@/lib/utils"

type SectionHeadingProps = {
  title: string
  /** Optional slot rendered on the opposite side, e.g. a "See All" link. */
  action?: React.ReactNode
  as?: "h1" | "h2" | "h3"
  className?: string
}

/** Heavy condensed section title used across feed sections. */
export function SectionHeading({
  title,
  action,
  as: Heading = "h2",
  className,
}: SectionHeadingProps) {
  return (
    <div className={cn("flex items-baseline justify-between gap-4", className)}>
      <Heading className="font-heading text-3xl tracking-tight uppercase sm:text-4xl">
        {title}
      </Heading>
      {action ? <div className="shrink-0">{action}</div> : null}
    </div>
  )
}
