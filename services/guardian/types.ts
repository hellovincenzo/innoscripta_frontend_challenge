export interface GuardianArticle {
  id: string
  webTitle: string
  webUrl: string
  webPublicationDate: string
  sectionName: string
  fields?: {
    thumbnail?: string
    trailText?: string
    byline?: string
  }
}

export interface GuardianResponse {
  response: {
    status: string
    results: GuardianArticle[]
  }
}
