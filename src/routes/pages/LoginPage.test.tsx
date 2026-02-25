/* eslint-disable @typescript-eslint/no-explicit-any */
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";
import { LoginPage } from "./LoginPage";

// Mock auth session
vi.mock("@/lib/auth/session", () => ({
  login: vi.fn(),
  fetchMe: vi.fn(),
  logout: vi.fn(),
}));

import { login, fetchMe, logout } from "@/lib/auth/session";
const mockLogin = vi.mocked(login);
const mockFetchMe = vi.mocked(fetchMe);
const mockLogout = vi.mocked(logout);

// Mock navigate
const mockNavigate = vi.fn();
vi.mock("react-router-dom", async () => {
  const actual = await vi.importActual("react-router-dom");
  return { ...actual, useNavigate: () => mockNavigate };
});

function renderLoginPage() {
  return render(
    <MemoryRouter>
      <LoginPage />
    </MemoryRouter>,
  );
}

describe("LoginPage", () => {
  afterEach(() => {
    vi.resetAllMocks();
  });

  it("renders admin sign in heading", () => {
    renderLoginPage();
    expect(
      screen.getByRole("heading", { name: /admin sign in/i }),
    ).toBeInTheDocument();
  });

  it("renders login and password fields", () => {
    renderLoginPage();
    expect(screen.getByLabelText("Login")).toBeInTheDocument();
    expect(screen.getByLabelText("Password")).toBeInTheDocument();
  });

  it("renders a submit button", () => {
    renderLoginPage();
    expect(
      screen.getByRole("button", { name: /sign in/i }),
    ).toBeInTheDocument();
  });

  it("shows validation errors for empty fields", async () => {
    const user = userEvent.setup();
    renderLoginPage();

    await user.click(screen.getByRole("button", { name: /sign in/i }));

    await waitFor(() => {
      expect(screen.getByText("Minimum 3 characters")).toBeInTheDocument();
    });
    expect(screen.getByText("Minimum 8 characters")).toBeInTheDocument();
    // login should NOT have been called
    expect(mockLogin).not.toHaveBeenCalled();
  });

  it("shows validation error for short login", async () => {
    const user = userEvent.setup();
    renderLoginPage();

    await user.type(screen.getByLabelText("Login"), "ab");
    await user.type(screen.getByLabelText("Password"), "password123");
    await user.click(screen.getByRole("button", { name: /sign in/i }));

    await waitFor(() => {
      expect(screen.getByText("Minimum 3 characters")).toBeInTheDocument();
    });
    expect(mockLogin).not.toHaveBeenCalled();
  });

  it("shows validation error for short password", async () => {
    const user = userEvent.setup();
    renderLoginPage();

    await user.type(screen.getByLabelText("Login"), "admin");
    await user.type(screen.getByLabelText("Password"), "short");
    await user.click(screen.getByRole("button", { name: /sign in/i }));

    await waitFor(() => {
      expect(screen.getByText("Minimum 8 characters")).toBeInTheDocument();
    });
    expect(mockLogin).not.toHaveBeenCalled();
  });

  it("navigates to / on successful admin login", async () => {
    const user = userEvent.setup();
    mockLogin.mockResolvedValue({} as any);
    mockFetchMe.mockResolvedValue({ id: "1", login: "admin", role: "admin" } as any);

    renderLoginPage();

    await user.type(screen.getByLabelText("Login"), "admin");
    await user.type(screen.getByLabelText("Password"), "admin123");
    await user.click(screen.getByRole("button", { name: /sign in/i }));

    await waitFor(() => {
      expect(mockNavigate).toHaveBeenCalledWith("/");
    });
  });

  it("shows error and logs out when user is not admin", async () => {
    const user = userEvent.setup();
    mockLogin.mockResolvedValue({} as any);
    mockFetchMe.mockResolvedValue({ id: "2", login: "user1", role: "user" } as any);
    mockLogout.mockResolvedValue({} as any);

    renderLoginPage();

    await user.type(screen.getByLabelText("Login"), "user1");
    await user.type(screen.getByLabelText("Password"), "password123");
    await user.click(screen.getByRole("button", { name: /sign in/i }));

    await waitFor(() => {
      expect(screen.getByText("Not enough permissions for the admin panel")).toBeInTheDocument();
    });
    expect(mockLogout).toHaveBeenCalled();
    expect(mockNavigate).not.toHaveBeenCalled();
  });

  it("shows error on login failure", async () => {
    const user = userEvent.setup();
    mockLogin.mockRejectedValue(new Error("401"));

    renderLoginPage();

    await user.type(screen.getByLabelText("Login"), "admin");
    await user.type(screen.getByLabelText("Password"), "wrongpassword");
    await user.click(screen.getByRole("button", { name: /sign in/i }));

    await waitFor(() => {
      expect(screen.getByText("Invalid login or password")).toBeInTheDocument();
    });
  });
});
