import { Api } from "@/lib/api/generated/Api";
import { Login } from "@/lib/api/generated/Login";
import { Users } from "@/lib/api/generated/Users";
import { Refresh } from "@/lib/api/generated/Refresh";
import { createAuthFetch } from "@/lib/api/authFetch";

// VITE_API_BASE_URL should be either empty (use Vite proxy in dev) or a full
// origin like "http://example.com".  When empty every request goes through the
// Vite dev-server proxy that forwards /api/* → localhost:8080.
const envBaseUrl = (import.meta.env.VITE_API_BASE_URL ?? "").replace(/\/$/, "");

// Generated paths are inconsistent:
//   Admin endpoints already include the full path  : /api/v1/admin/users
//   Other endpoints use paths relative to basePath : /login, /users/me, …
// So we need two different baseUrl values:
//   - adminBaseUrl: just the origin (or "" for same-origin / proxy)
//   - otherBaseUrl: origin + /api/v1
const origin = envBaseUrl.replace(/\/api\/v1$/, "");
const adminBaseUrl = origin; // "" in dev → relative, proxy handles it
const otherBaseUrl = `${origin}/api/v1`; // "/api/v1" in dev

const baseApiParams = {
  credentials: "include" as const,
};
const refreshUrl = `${origin}/api/v1/refresh`;
const customFetch = createAuthFetch(refreshUrl);

export const api = new Api({ baseUrl: adminBaseUrl, baseApiParams, customFetch });
export const loginApi = new Login({ baseUrl: otherBaseUrl, baseApiParams, customFetch });
export const usersApi = new Users({ baseUrl: otherBaseUrl, baseApiParams, customFetch });
export const refreshApi = new Refresh({ baseUrl: otherBaseUrl, baseApiParams });
