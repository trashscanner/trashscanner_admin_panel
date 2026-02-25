/* eslint-disable @typescript-eslint/no-explicit-any */
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { UsersPage } from "./UsersPage";

// Mock SDK
vi.mock("@/lib/api/sdk", () => ({
  api: {
    v1AdminUsersList: vi.fn(),
  },
}));

import { api } from "@/lib/api/sdk";
const mockList = vi.mocked(api.v1AdminUsersList);

const USERS_FIXTURE = [
  {
    id: "1",
    login: "admin",
    name: "Admin User",
    role: "admin",
    deleted: false,
    last_login_at: "2025-01-15T10:00:00Z",
    stat: { status: "active", files_scanned: 42, rating: 95 },
  },
  {
    id: "2",
    login: "johndoe",
    name: "John Doe",
    role: "user",
    deleted: false,
    last_login_at: "2025-02-10T08:30:00Z",
    stat: { status: "active", files_scanned: 10, rating: 50 },
  },
  {
    id: "3",
    login: "deleted_user",
    name: "Deleted User",
    role: "user",
    deleted: true,
    last_login_at: "0001-01-01T00:00:00Z",
    stat: { status: "deleted", files_scanned: 0, rating: 0 },
  },
];

function renderPage() {
  const qc = new QueryClient({
    defaultOptions: { queries: { retry: false } },
  });

  mockList.mockResolvedValue({
    data: { users: USERS_FIXTURE, total_count: 3 },
  } as any);

  return render(
    <QueryClientProvider client={qc}>
      <MemoryRouter>
        <UsersPage />
      </MemoryRouter>
    </QueryClientProvider>,
  );
}

describe("UsersPage", () => {
  afterEach(() => {
    vi.resetAllMocks();
  });

  it("renders the Users heading", async () => {
    renderPage();
    expect(
      screen.getByRole("heading", { name: /users/i }),
    ).toBeInTheDocument();
  });

  it("shows the create user button", () => {
    renderPage();
    expect(
      screen.getByRole("link", { name: /create user/i }),
    ).toBeInTheDocument();
  });

  it("displays users after loading", async () => {
    renderPage();

    await waitFor(() => {
      expect(screen.getByText("Admin User")).toBeInTheDocument();
    });
    expect(screen.getByText("John Doe")).toBeInTheDocument();
    expect(screen.getByText("Deleted User")).toBeInTheDocument();
  });

  it("displays stats cards", async () => {
    renderPage();

    await waitFor(() => {
      expect(screen.getByText("Total users")).toBeInTheDocument();
    });
    expect(screen.getByText("Active")).toBeInTheDocument();
    expect(screen.getByText("Admins")).toBeInTheDocument();
  });

  it("shows correct total count", async () => {
    renderPage();

    await waitFor(() => {
      // total_count = 3
      expect(screen.getByText("3")).toBeInTheDocument();
    });
  });

  it("renders the search input", () => {
    renderPage();
    expect(
      screen.getByPlaceholderText(/filter by name/i),
    ).toBeInTheDocument();
  });

  it("filters users by search query", async () => {
    const user = userEvent.setup();
    renderPage();

    // Wait for data to load
    await waitFor(() => {
      expect(screen.getByText("Admin User")).toBeInTheDocument();
    });

    const searchInput = screen.getByPlaceholderText(/filter by name/i);
    await user.type(searchInput, "john");

    // John should be visible, others should not
    expect(screen.getByText("John Doe")).toBeInTheDocument();
    expect(screen.queryByText("Admin User")).not.toBeInTheDocument();
    expect(screen.queryByText("Deleted User")).not.toBeInTheDocument();
  });

  it("shows no matches message for unmatched search", async () => {
    const user = userEvent.setup();
    renderPage();

    await waitFor(() => {
      expect(screen.getByText("Admin User")).toBeInTheDocument();
    });

    const searchInput = screen.getByPlaceholderText(/filter by name/i);
    await user.type(searchInput, "zzzzzzz");

    expect(screen.getByText("No matches")).toBeInTheDocument();
  });

  it("shows user roles as badges", async () => {
    renderPage();

    await waitFor(() => {
      expect(screen.getByText("Admin User")).toBeInTheDocument();
    });

    // "admin" appears as both login text and role badge — use getAllByText
    const adminTexts = screen.getAllByText("admin");
    const adminBadge = adminTexts.find((el) => el.classList.contains("badge"));
    expect(adminBadge).toBeDefined();

    // two users have role "user"
    const userBadges = screen.getAllByText("user").filter((el) => el.classList.contains("badge"));
    expect(userBadges).toHaveLength(2);
  });

  it("shows scans count", async () => {
    renderPage();

    await waitFor(() => {
      expect(screen.getByText("42")).toBeInTheDocument();
    });
  });

  it("shows error alert when query fails", async () => {
    const qc = new QueryClient({
      defaultOptions: { queries: { retry: false } },
    });
    mockList.mockRejectedValue(new Error("network"));

    render(
      <QueryClientProvider client={qc}>
        <MemoryRouter>
          <UsersPage />
        </MemoryRouter>
      </QueryClientProvider>,
    );

    await waitFor(() => {
      expect(screen.getByText(/failed to load user data/i)).toBeInTheDocument();
    });
  });

  it("formats Go zero-date as Never", async () => {
    renderPage();

    await waitFor(() => {
      expect(screen.getByText("Never")).toBeInTheDocument();
    });
  });

  it("links each user row to detail page", async () => {
    renderPage();

    await waitFor(() => {
      expect(screen.getByText("Admin User")).toBeInTheDocument();
    });

    const adminLink = screen.getByText("Admin User").closest("a");
    expect(adminLink).toHaveAttribute("href", "/users/1");
  });
});
