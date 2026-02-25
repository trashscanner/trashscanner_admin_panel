/* eslint-disable @typescript-eslint/no-explicit-any */
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { UserDetailsPage } from "./UserDetailsPage";

// Mock SDK
vi.mock("@/lib/api/sdk", () => ({
  api: {
    v1AdminUsersDetail: vi.fn(),
  },
}));

// Mock storage helper — return a predictable URL
vi.mock("@/lib/api/storage", () => ({
  getScanImageUrl: (key: string | undefined) =>
    key ? `https://storage.test/${key}` : null,
}));

import { api } from "@/lib/api/sdk";
const mockDetail = vi.mocked(api.v1AdminUsersDetail);

const USER_DETAIL_FIXTURE = {
  id: "abc-123",
  login: "johndoe",
  name: "John Doe",
  role: "user",
  avatar: "",
  deleted: false,
  last_login_at: "2025-06-10T14:30:00Z",
  created_at: "2024-03-01T12:00:00Z",
  stat: {
    status: "active",
    files_scanned: 15,
    rating: 72,
    total_weight: 3.5,
    last_scanned_at: "2025-06-09T10:00:00Z",
    trash_by_types: { plastic: 8, paper: 5, glass: 2 },
  },
  predictions: [
    {
      id: "pred-1",
      status: "completed",
      created_at: "2025-06-09T10:00:00Z",
      scan_key: "scans/pred-1.jpg",
      result: { plastic: 0.85, paper: 0.1, glass: 0.05 },
    },
    {
      id: "pred-2",
      status: "processing",
      created_at: "2025-06-08T09:00:00Z",
      scan_key: "scans/pred-2.jpg",
      result: null,
    },
    {
      id: "pred-3",
      status: "failed",
      created_at: "2025-06-07T08:00:00Z",
      scan_key: "",
      error: "model timeout",
      result: null,
    },
  ],
};

function renderPage(userId = "abc-123", fixture = USER_DETAIL_FIXTURE) {
  const qc = new QueryClient({
    defaultOptions: { queries: { retry: false } },
  });

  mockDetail.mockResolvedValue({ data: fixture } as any);

  return render(
    <QueryClientProvider client={qc}>
      <MemoryRouter initialEntries={[`/users/${userId}`]}>
        <Routes>
          <Route path="/users/:userId" element={<UserDetailsPage />} />
        </Routes>
      </MemoryRouter>
    </QueryClientProvider>,
  );
}

describe("UserDetailsPage", () => {
  afterEach(() => {
    vi.resetAllMocks();
  });

  // ── Loading & skeleton ──────────────────────────────────────────

  it("shows skeleton while loading", () => {
    const qc = new QueryClient({
      defaultOptions: { queries: { retry: false } },
    });
    // Never resolve — keep loading
    mockDetail.mockReturnValue(new Promise(() => {}) as any);

    render(
      <QueryClientProvider client={qc}>
        <MemoryRouter initialEntries={["/users/abc-123"]}>
          <Routes>
            <Route path="/users/:userId" element={<UserDetailsPage />} />
          </Routes>
        </MemoryRouter>
      </QueryClientProvider>,
    );

    // Back link should still be visible during loading
    expect(screen.getByText(/back to users/i)).toBeInTheDocument();
    // Skeleton elements should be present (multiple skeleton divs)
    const skeletons = document.querySelectorAll(".skeleton");
    expect(skeletons.length).toBeGreaterThan(0);
  });

  // ── Error state ─────────────────────────────────────────────────

  it("shows error state when query fails", async () => {
    const qc = new QueryClient({
      defaultOptions: { queries: { retry: false } },
    });
    mockDetail.mockRejectedValue(new Error("network error"));

    render(
      <QueryClientProvider client={qc}>
        <MemoryRouter initialEntries={["/users/abc-123"]}>
          <Routes>
            <Route path="/users/:userId" element={<UserDetailsPage />} />
          </Routes>
        </MemoryRouter>
      </QueryClientProvider>,
    );

    await waitFor(() => {
      expect(screen.getByText("User not found")).toBeInTheDocument();
    });
    expect(
      screen.getByText(/this user may have been deleted/i),
    ).toBeInTheDocument();
  });

  // ── Profile rendering ───────────────────────────────────────────

  it("renders user name and login", async () => {
    renderPage();

    await waitFor(() => {
      expect(
        screen.getByRole("heading", { name: "John Doe" }),
      ).toBeInTheDocument();
    });
    expect(screen.getByText("johndoe")).toBeInTheDocument();
  });

  it("shows placeholder avatar with initial when no avatar URL", async () => {
    renderPage();

    await waitFor(() => {
      expect(screen.getByText("J")).toBeInTheDocument();
    });
    const placeholder = screen.getByText("J");
    expect(placeholder.classList.contains("user-avatar--placeholder")).toBe(
      true,
    );
  });

  it("shows avatar image when avatar URL is present", async () => {
    renderPage("abc-123", {
      ...USER_DETAIL_FIXTURE,
      avatar: "https://example.com/avatar.jpg",
    });

    await waitFor(() => {
      expect(screen.getByAltText("John Doe")).toBeInTheDocument();
    });
    const img = screen.getByAltText("John Doe") as HTMLImageElement;
    expect(img.src).toBe("https://example.com/avatar.jpg");
  });

  it("shows role and status badges", async () => {
    renderPage();

    await waitFor(() => {
      expect(screen.getByText("user")).toBeInTheDocument();
    });
    expect(screen.getByText("active")).toBeInTheDocument();
  });

  it("shows deleted badge when user is deleted", async () => {
    renderPage("abc-123", { ...USER_DETAIL_FIXTURE, deleted: true });

    await waitFor(() => {
      expect(screen.getByText("deleted")).toBeInTheDocument();
    });
  });

  // ── Stats grid ──────────────────────────────────────────────────

  it("renders all stat labels", async () => {
    renderPage();

    await waitFor(() => {
      expect(screen.getByText("Rating")).toBeInTheDocument();
    });
    // "Scans" appears twice (stat label + section heading), use getAllByText
    expect(screen.getAllByText("Scans").length).toBeGreaterThanOrEqual(1);
    expect(screen.getByText("Total weight")).toBeInTheDocument();
    expect(screen.getByText("Last login")).toBeInTheDocument();
    expect(screen.getByText("Last scan")).toBeInTheDocument();
    expect(screen.getByText("Registered")).toBeInTheDocument();
  });

  it("displays stat values correctly", async () => {
    renderPage();

    await waitFor(() => {
      expect(screen.getByText("72")).toBeInTheDocument(); // rating
    });
    expect(screen.getByText("15")).toBeInTheDocument(); // scans
    expect(screen.getByText("3.5 kg")).toBeInTheDocument(); // weight
  });

  it("formats Go zero-date as Never", async () => {
    renderPage("abc-123", {
      ...USER_DETAIL_FIXTURE,
      last_login_at: "0001-01-01T00:00:00Z",
    });

    await waitFor(() => {
      expect(screen.getByText("Never")).toBeInTheDocument();
    });
  });

  // ── Trash by types ──────────────────────────────────────────────

  it("renders trash-by-types badges", async () => {
    renderPage();

    await waitFor(() => {
      expect(screen.getByText("Trash by types")).toBeInTheDocument();
    });
    expect(screen.getByText(/plastic: 8/)).toBeInTheDocument();
    expect(screen.getByText(/paper: 5/)).toBeInTheDocument();
    expect(screen.getByText(/glass: 2/)).toBeInTheDocument();
  });

  it("hides trash-by-types when empty", async () => {
    const emptyTrashStat = { ...USER_DETAIL_FIXTURE.stat, trash_by_types: {} };
    renderPage("abc-123", {
      ...USER_DETAIL_FIXTURE,
      stat: emptyTrashStat as typeof USER_DETAIL_FIXTURE.stat,
    });

    await waitFor(() => {
      expect(screen.getByText("John Doe")).toBeInTheDocument();
    });
    expect(screen.queryByText("Trash by types")).not.toBeInTheDocument();
  });

  // ── Predictions / Scans ─────────────────────────────────────────

  it("renders prediction cards", async () => {
    renderPage();

    await waitFor(() => {
      // Use heading role to target the section heading specifically
      expect(
        screen.getByRole("heading", { name: "Scans" }),
      ).toBeInTheDocument();
    });

    // Completed prediction shows result bars
    expect(screen.getByText("completed")).toBeInTheDocument();
    expect(screen.getByText("85.0%")).toBeInTheDocument();
    expect(screen.getByText("10.0%")).toBeInTheDocument();

    // Processing prediction
    expect(screen.getByText("processing")).toBeInTheDocument();
    expect(screen.getByText("Processing...")).toBeInTheDocument();

    // Failed prediction
    expect(screen.getByText("failed")).toBeInTheDocument();
    expect(screen.getByText("model timeout")).toBeInTheDocument();
  });

  it("shows 'No scans yet' when predictions are empty", async () => {
    renderPage("abc-123", {
      ...USER_DETAIL_FIXTURE,
      stat: { ...USER_DETAIL_FIXTURE.stat, files_scanned: 0 },
      predictions: [],
    });

    await waitFor(() => {
      expect(screen.getByText("No scans yet")).toBeInTheDocument();
    });
  });

  it("shows scan image when scan_key is present", async () => {
    renderPage();

    await waitFor(() => {
      expect(screen.getByText("completed")).toBeInTheDocument();
    });

    const images = screen.getAllByAltText("Scan");
    expect(images.length).toBeGreaterThan(0);
    expect((images[0] as HTMLImageElement).src).toBe(
      "https://storage.test/scans/pred-1.jpg",
    );
  });

  it("shows 'No image' placeholder when scan_key is empty", async () => {
    renderPage();

    await waitFor(() => {
      expect(screen.getByText("failed")).toBeInTheDocument();
    });
    // pred-3 has scan_key = "" → should show placeholder
    expect(screen.getByText("No image")).toBeInTheDocument();
  });

  // ── Pagination ──────────────────────────────────────────────────

  it("shows pagination when totalScans > page size", async () => {
    renderPage("abc-123", {
      ...USER_DETAIL_FIXTURE,
      stat: { ...USER_DETAIL_FIXTURE.stat, files_scanned: 20 },
    });

    await waitFor(() => {
      expect(screen.getByText(/page 1 of/i)).toBeInTheDocument();
    });
    expect(screen.getByRole("button", { name: /back/i })).toBeDisabled();
    expect(screen.getByRole("button", { name: /next/i })).toBeEnabled();
  });

  it("navigates to next page on click", async () => {
    const user = userEvent.setup();
    renderPage("abc-123", {
      ...USER_DETAIL_FIXTURE,
      stat: { ...USER_DETAIL_FIXTURE.stat, files_scanned: 20 },
    });

    await waitFor(() => {
      expect(screen.getByText(/page 1 of/i)).toBeInTheDocument();
    });

    await user.click(screen.getByRole("button", { name: /next/i }));

    await waitFor(() => {
      expect(screen.getByText(/page 2 of/i)).toBeInTheDocument();
    });

    // Back button should now be enabled
    expect(screen.getByRole("button", { name: /back/i })).toBeEnabled();
  });

  it("hides pagination when scans fit on one page", async () => {
    renderPage("abc-123", {
      ...USER_DETAIL_FIXTURE,
      stat: { ...USER_DETAIL_FIXTURE.stat, files_scanned: 3 },
    });

    await waitFor(() => {
      expect(
        screen.getByRole("heading", { name: "Scans" }),
      ).toBeInTheDocument();
    });
    expect(screen.queryByText(/page \d+ of/i)).not.toBeInTheDocument();
  });

  // ── Back link ───────────────────────────────────────────────────

  it("has a back link pointing to users list", async () => {
    renderPage();

    await waitFor(() => {
      expect(screen.getByText("John Doe")).toBeInTheDocument();
    });

    const backLinks = screen.getAllByText(/back to users/i);
    const link = backLinks[0]!.closest("a");
    expect(link).toHaveAttribute("href", "/");
  });

  // ── API call ────────────────────────────────────────────────────

  it("calls API with correct userId and pagination params", async () => {
    renderPage("user-xyz-789");

    await waitFor(() => {
      expect(mockDetail).toHaveBeenCalled();
    });

    expect(mockDetail).toHaveBeenCalledWith(
      { userId: "user-xyz-789", limit: 6, offset: 0 },
      { credentials: "include" },
    );
  });
});
