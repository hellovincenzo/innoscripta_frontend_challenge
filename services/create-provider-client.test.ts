import { describe, expect, it } from "vitest"

import { ApiError } from "@/api"

import { createProviderClient } from "./create-provider-client"

describe("createProviderClient", () => {
  it("throws an ApiError when the key is missing", () => {
    expect(() =>
      createProviderClient({
        baseURL: "https://x.test",
        apiKey: undefined,
        keyParam: "api-key",
        providerName: "Test",
      })
    ).toThrowError(ApiError)
  })

  it("names the provider in the error message", () => {
    expect(() =>
      createProviderClient({
        baseURL: "https://x.test",
        apiKey: undefined,
        keyParam: "api-key",
        providerName: "The Guardian",
      })
    ).toThrowError(/The Guardian/)
  })

  it("builds a client with the base URL and key param when configured", () => {
    const client = createProviderClient({
      baseURL: "https://x.test",
      apiKey: "secret",
      keyParam: "api-key",
      providerName: "Test",
    })

    expect(client.defaults.baseURL).toBe("https://x.test")
    expect(client.defaults.params).toEqual({ "api-key": "secret" })
  })
})
