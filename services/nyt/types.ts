export interface NytImage {
  url: string
  height?: number
  width?: number
}

/** NYT's Article Search multimedia is an object keyed by rendition. */
export interface NytMultimedia {
  default?: NytImage
  thumbnail?: NytImage
  caption?: string
  credit?: string
}

export interface NytArticle {
  _id: string
  web_url: string
  abstract: string
  pub_date: string
  section_name?: string
  headline: { main: string }
  byline?: { original: string | null }
  multimedia?: NytMultimedia
}

export interface NytResponse {
  response: {
    docs: NytArticle[]
  }
}
