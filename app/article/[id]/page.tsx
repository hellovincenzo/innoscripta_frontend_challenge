"use client"

import Link from "next/link"
import { useParams } from "next/navigation"

import { Container, EmptyState } from "@/components/common"
import { BackButton } from "@/components/molecules"
import { ArticleDetail } from "@/components/organisms"
import { buttonVariants } from "@/components/ui/button"
import { useArticleDetail } from "@/hooks"

export default function ArticlePage() {
  const params = useParams<{ id: string }>()
  const id = decodeURIComponent(params.id)
  const { article, related } = useArticleDetail(id)

  return (
    <Container className="py-8">
      {article ? (
        <ArticleDetail article={article} related={related} />
      ) : (
        <div className="flex flex-col items-center gap-6">
          <EmptyState
            title="Article not available"
            description="This article isn't loaded. Open the feed and pick it from there, or head back home."
          />
          <div className="flex gap-3">
            <BackButton />
            <Link href="/" className={buttonVariants({ variant: "outline" })}>
              Go to feed
            </Link>
          </div>
        </div>
      )}
    </Container>
  )
}
