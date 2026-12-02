import { ApiError, request } from "./request.js";

function mockFetch(body: unknown, status = 200) {
  vi.stubGlobal(
    "fetch",
    vi.fn().mockResolvedValue(new Response(JSON.stringify(body), { status })),
  );
}

afterEach(() => {
  vi.unstubAllGlobals();
});

describe("request", () => {
  it("returns data of a success envelope", async () => {
    mockFetch({ error: false, data: "pong" });

    await expect(request<string>("/ping")).resolves.toBe("pong");
  });

  it("throws an ApiError for a failure envelope", async () => {
    mockFetch({ error: true, message: "boom" }, 500);

    await expect(request("/ping")).rejects.toThrow(ApiError);
  });
});
