import { Container, SectionHeading, Tag } from "@/components/common"

export default function HomePage() {
  return (
    <Container className="py-12">
      <div className="flex flex-col gap-3">
        <Tag className="w-fit">Foundation ready</Tag>
        <h1 className="max-w-2xl font-heading text-5xl leading-[0.95] tracking-tight uppercase sm:text-6xl">
          One feed for every story worth reading
        </h1>
        <p className="max-w-xl text-muted-foreground">
          The global shell, design system and data-fetching foundation are in
          place. News sections will plug into this layout next.
        </p>
      </div>

      <section className="mt-16">
        <SectionHeading title="Top News" />
        <p className="mt-4 text-sm text-muted-foreground">
          Article cards will render here once the feed feature lands.
        </p>
      </section>
    </Container>
  )
}
