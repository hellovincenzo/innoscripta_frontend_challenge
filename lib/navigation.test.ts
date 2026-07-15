import { describe, expect, it } from "vitest"

import { articleHref } from "./navigation"

describe("articleHref", () => {
  it("encodes the ':' and '/' in namespaced ids", () => {
    expect(articleHref("guardian:world/2026/story")).toBe(
      "/article/guardian%3Aworld%2F2026%2Fstory"
    )
  })
})
