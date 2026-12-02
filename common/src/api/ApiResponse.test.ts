import {
  createApiFailure,
  createApiSuccess,
  isApiResponse,
} from "./ApiResponse.js";

describe("ApiResponse", () => {
  it("creates envelopes that pass isApiResponse", () => {
    expect(isApiResponse(createApiSuccess("pong"))).toBe(true);
    expect(isApiResponse(createApiFailure("boom"))).toBe(true);
  });

  it("rejects values that are not an envelope", () => {
    expect(isApiResponse("pong")).toBe(false);
    expect(isApiResponse({ error: true })).toBe(false);
  });
});
