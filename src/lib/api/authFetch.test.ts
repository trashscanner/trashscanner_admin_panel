import { createAuthFetch } from "./authFetch";

const REFRESH_URL = "/api/v1/refresh";

// Minimal Response-like object that satisfies the fetch contract
function fakeResponse(status: number, body = {}): Response {
  return {
    ok: status >= 200 && status < 300,
    status,
    json: () => Promise.resolve(body),
    headers: new Headers(),
    redirected: false,
    statusText: String(status),
    type: "basic" as ResponseType,
    url: "",
    clone: () => fakeResponse(status, body),
    body: null,
    bodyUsed: false,
    arrayBuffer: () => Promise.resolve(new ArrayBuffer(0)),
    blob: () => Promise.resolve(new Blob()),
    formData: () => Promise.resolve(new FormData()),
    text: () => Promise.resolve(JSON.stringify(body)),
    bytes: () => Promise.resolve(new Uint8Array()),
  } as Response;
}

describe("createAuthFetch", () => {
  const originalFetch = globalThis.fetch;

  afterEach(() => {
    globalThis.fetch = originalFetch;
  });

  it("returns the response directly when status is not 401", async () => {
    const ok = fakeResponse(200, { data: "ok" });
    globalThis.fetch = vi.fn().mockResolvedValue(ok);

    const authFetch = createAuthFetch(REFRESH_URL);
    const result = await authFetch("/api/v1/users/me");

    expect(result).toBe(ok);
    expect(globalThis.fetch).toHaveBeenCalledTimes(1);
  });

  it("attempts refresh then retries on 401", async () => {
    const unauthorised = fakeResponse(401);
    const refreshOk = fakeResponse(200);
    const retryOk = fakeResponse(200, { id: "123" });

    globalThis.fetch = vi
      .fn()
      // first call: original request -> 401
      .mockResolvedValueOnce(unauthorised)
      // second call: refresh -> 200
      .mockResolvedValueOnce(refreshOk)
      // third call: retry original -> 200
      .mockResolvedValueOnce(retryOk);

    const authFetch = createAuthFetch(REFRESH_URL);
    const result = await authFetch("/api/v1/users/me");

    expect(result).toBe(retryOk);
    expect(globalThis.fetch).toHaveBeenCalledTimes(3);

    // Verify second call is the refresh request
    const refreshCall = (globalThis.fetch as ReturnType<typeof vi.fn>).mock.calls[1] as [RequestInfo | URL, RequestInit | undefined];
    const [refreshInput, refreshInit] = refreshCall;
    expect(refreshInput).toBe(REFRESH_URL);
    expect(refreshInit?.method).toBe("POST");
  });

  it("returns original 401 response when refresh fails", async () => {
    const unauthorised = fakeResponse(401);
    const refreshFail = fakeResponse(403);

    globalThis.fetch = vi
      .fn()
      .mockResolvedValueOnce(unauthorised)
      .mockResolvedValueOnce(refreshFail);

    const authFetch = createAuthFetch(REFRESH_URL);
    const result = await authFetch("/api/v1/users/me");

    expect(result).toBe(unauthorised);
    // Should NOT retry the original request
    expect(globalThis.fetch).toHaveBeenCalledTimes(2);
  });

  it("returns original 401 response when refresh throws", async () => {
    const unauthorised = fakeResponse(401);

    globalThis.fetch = vi
      .fn()
      .mockResolvedValueOnce(unauthorised)
      .mockRejectedValueOnce(new Error("network error"));

    const authFetch = createAuthFetch(REFRESH_URL);
    const result = await authFetch("/api/v1/users/me");

    expect(result).toBe(unauthorised);
    expect(globalThis.fetch).toHaveBeenCalledTimes(2);
  });

  it("passes init options through to the original request", async () => {
    const ok = fakeResponse(200);
    globalThis.fetch = vi.fn().mockResolvedValue(ok);

    const authFetch = createAuthFetch(REFRESH_URL);
    const init = { method: "POST", headers: { "X-Custom": "1" } };
    await authFetch("/api/v1/something", init);

    expect(globalThis.fetch).toHaveBeenCalledWith("/api/v1/something", init);
  });
});
