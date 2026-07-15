import { describe, expect, it } from "vitest"

import { formatArticleDate } from "./format-date"

const NOW = new Date("2026-07-15T12:00:00Z").getTime()

describe("formatArticleDate", () => {
  it("returns 'just now' for very recent dates", () => {
    expect(formatArticleDate("2026-07-15T11:59:30Z", NOW)).toBe("just now")
  })

  it("returns minutes for the last hour", () => {
    expect(formatArticleDate("2026-07-15T11:45:00Z", NOW)).toBe("15 min ago")
  })

  it("returns hours within the last day", () => {
    expect(formatArticleDate("2026-07-15T09:00:00Z", NOW)).toBe("3 h ago")
  })

  it("returns an absolute date beyond a day", () => {
    expect(formatArticleDate("2026-07-10T09:00:00Z", NOW)).toBe("Jul 10, 2026")
  })

  it("returns an empty string for an invalid date", () => {
    expect(formatArticleDate("not-a-date", NOW)).toBe("")
  })
})
