export interface NytMultimedia {
  url: string
  type: string
}

export interface NytArticle {
  _id: string
  web_url: string
  abstract: string
  pub_date: string
  section_name?: string
  headline: { main: string }
  byline?: { original: string | null }
  multimedia?: NytMultimedia[]
}

export interface NytResponse {
  response: {
    docs: NytArticle[]
  }
}
