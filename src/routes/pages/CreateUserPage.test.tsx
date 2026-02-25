/* eslint-disable @typescript-eslint/no-explicit-any */
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { CreateUserPage } from "./CreateUserPage";

// Mock SDK
vi.mock("@/lib/api/sdk", () => ({
  api: {
    v1AdminUsersCreate: vi.fn(),
  },
}));

import { api } from "@/lib/api/sdk";
const mockCreate = vi.mocked(api.v1AdminUsersCreate);

// Mock navigate
const mockNavigate = vi.fn();
vi.mock("react-router-dom", async () => {
  const actual = await vi.importActual("react-router-dom");
  return { ...actual, useNavigate: () => mockNavigate };
});

// Mock toast
vi.mock("@/lib/toast", () => ({
  toast: {
    success: vi.fn(),
    error: vi.fn(),
    info: vi.fn(),
    dismiss: vi.fn(),
    subscribe: vi.fn(() => () => {}),
    getSnapshot: vi.fn(() => []),
  },
}));

function renderPage() {
  const qc = new QueryClient({
    defaultOptions: { queries: { retry: false }, mutations: { retry: false } },
  });
  return render(
    <QueryClientProvider client={qc}>
      <MemoryRouter>
        <CreateUserPage />
      </MemoryRouter>
    </QueryClientProvider>,
  );
}

describe("CreateUserPage", () => {
  afterEach(() => {
    vi.resetAllMocks();
  });

  it("renders the create user heading", () => {
    renderPage();
    expect(
      screen.getByRole("heading", { name: /create user/i }),
    ).toBeInTheDocument();
  });

  it("renders all form fields", () => {
    renderPage();
    expect(screen.getByLabelText("Login")).toBeInTheDocument();
    expect(screen.getByLabelText("Name")).toBeInTheDocument();
    expect(screen.getByLabelText("Password")).toBeInTheDocument();
    expect(screen.getByLabelText("Role")).toBeInTheDocument();
  });

  it("renders the submit and cancel buttons", () => {
    renderPage();
    expect(screen.getByRole("button", { name: /create user/i })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /cancel/i })).toBeInTheDocument();
  });

  it("shows validation errors for empty submission", async () => {
    const user = userEvent.setup();
    renderPage();

    await user.click(screen.getByRole("button", { name: /create user/i }));

    await waitFor(() => {
      expect(screen.getByText("Minimum 3 characters")).toBeInTheDocument();
    });
    expect(screen.getByText("Minimum 2 characters")).toBeInTheDocument();
    expect(screen.getByText("Minimum 8 characters")).toBeInTheDocument();
    expect(mockCreate).not.toHaveBeenCalled();
  });

  it("shows validation error for short login", async () => {
    const user = userEvent.setup();
    renderPage();

    await user.type(screen.getByLabelText("Login"), "ab");
    await user.type(screen.getByLabelText("Name"), "Test User");
    await user.type(screen.getByLabelText("Password"), "password123");
    await user.click(screen.getByRole("button", { name: /create user/i }));

    await waitFor(() => {
      expect(screen.getByText("Minimum 3 characters")).toBeInTheDocument();
    });
    expect(mockCreate).not.toHaveBeenCalled();
  });

  it("submits with valid data and navigates on success", async () => {
    const user = userEvent.setup();
    mockCreate.mockResolvedValue({ data: { id: "new-id" } } as any);

    renderPage();

    await user.type(screen.getByLabelText("Login"), "newuser");
    await user.type(screen.getByLabelText("Name"), "New User");
    await user.type(screen.getByLabelText("Password"), "securepassword");
    await user.click(screen.getByRole("button", { name: /create user/i }));

    await waitFor(() => {
      expect(mockCreate).toHaveBeenCalledWith(
        expect.objectContaining({
          login: "newuser",
          name: "New User",
          password: "securepassword",
          role: "user",
        }),
        expect.objectContaining({ credentials: "include" }),
      );
    });

    await waitFor(() => {
      expect(mockNavigate).toHaveBeenCalledWith("/");
    });
  });

  it("allows selecting admin role", async () => {
    const user = userEvent.setup();
    mockCreate.mockResolvedValue({ data: { id: "admin-id" } } as any);

    renderPage();

    await user.type(screen.getByLabelText("Login"), "newadmin");
    await user.type(screen.getByLabelText("Name"), "New Admin");
    await user.type(screen.getByLabelText("Password"), "securepassword");
    await user.selectOptions(screen.getByLabelText("Role"), "admin");
    await user.click(screen.getByRole("button", { name: /create user/i }));

    await waitFor(() => {
      expect(mockCreate).toHaveBeenCalledWith(
        expect.objectContaining({ role: "admin" }),
        expect.anything(),
      );
    });
  });

  it("toggles password visibility", async () => {
    const user = userEvent.setup();
    renderPage();

    const pwInput = screen.getByLabelText("Password");
    expect(pwInput).toHaveAttribute("type", "password");

    await user.click(screen.getByLabelText("Show password"));
    expect(pwInput).toHaveAttribute("type", "text");

    await user.click(screen.getByLabelText("Hide password"));
    expect(pwInput).toHaveAttribute("type", "password");
  });

  it("has a back link to users list", () => {
    renderPage();
    const backLink = screen.getByRole("link", { name: /back to users/i });
    expect(backLink).toHaveAttribute("href", "/");
  });
});
