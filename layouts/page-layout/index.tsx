import { Container, SectionHeading } from "@/components/common"
import { ErrorBoundary } from "@/components/common/error-boundary"
import { cn } from "@/lib/utils"

type PageLayoutProps = {
  title?: string
  description?: string
  /** Slot rendered opposite the title, e.g. filters or a primary action. */
  action?: React.ReactNode
  className?: string
  children: React.ReactNode
}

/** Standard page frame: constrained width, optional header and error safety. */
export function PageLayout({
  title,
  description,
  action,
  className,
  children,
}: PageLayoutProps) {
  return (
    <Container className={cn("py-8 sm:py-12", className)}>
      {title ? (
        <header className="mb-8 flex flex-col gap-2">
          <SectionHeading as="h1" title={title} action={action} />
          {description ? (
            <p className="max-w-2xl text-muted-foreground">{description}</p>
          ) : null}
        </header>
      ) : null}
      <ErrorBoundary>{children}</ErrorBoundary>
    </Container>
  )
}
