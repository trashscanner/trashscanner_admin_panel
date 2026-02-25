/* eslint-disable @typescript-eslint/no-explicit-any */
import { renderHook, waitFor } from "@testing-library/react";
import { useSession } from "./useSession";

// Mock the session module so we control fetchMe behaviour
vi.mock("@/lib/auth/session", () => ({
  fetchMe: vi.fn(),
}));

import { fetchMe } from "@/lib/auth/session";
const mockFetchMe = vi.mocked(fetchMe);

describe("useSession", () => {
  afterEach(() => {
    vi.resetAllMocks();
  });

  it("starts in loading state", () => {
    mockFetchMe.mockReturnValue(new Promise(() => {})); // never resolves
    const { result } = renderHook(() => useSession());
    expect(result.current.status).toBe("loading");
    expect(result.current.user).toBeNull();
  });

  it("sets authenticated when fetchMe returns an admin", async () => {
    const admin = { id: "1", login: "admin", name: "Admin", role: "admin" };
    mockFetchMe.mockResolvedValue(admin as any);

    const { result } = renderHook(() => useSession());

    await waitFor(() => {
      expect(result.current.status).toBe("authenticated");
    });
    expect(result.current.user).toEqual(admin);
  });

  it("sets unauthenticated when user is not admin", async () => {
    const regularUser = { id: "2", login: "user1", name: "User", role: "user" };
    mockFetchMe.mockResolvedValue(regularUser as any);

    const { result } = renderHook(() => useSession());

    await waitFor(() => {
      expect(result.current.status).toBe("unauthenticated");
    });
    expect(result.current.user).toBeNull();
  });

  it("sets unauthenticated when fetchMe rejects", async () => {
    mockFetchMe.mockRejectedValue(new Error("401"));

    const { result } = renderHook(() => useSession());

    await waitFor(() => {
      expect(result.current.status).toBe("unauthenticated");
    });
    expect(result.current.user).toBeNull();
  });
});
