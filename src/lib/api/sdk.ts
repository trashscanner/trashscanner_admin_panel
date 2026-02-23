import { Api } from "@/lib/api/generated/Api";
import { Login } from "@/lib/api/generated/Login";
import { Users } from "@/lib/api/generated/Users";
import { Refresh } from "@/lib/api/generated/Refresh";
import { createAuthFetch } from "@/lib/api/authFetch";

const baseUrl = import.meta.env.VITE_API_BASE_URL ?? "";
const normalizedBaseUrl = baseUrl.replace(/\/$/, "");
const baseOrigin = normalizedBaseUrl.replace(/\/api\/v1$/, "");
const apiBaseUrl = baseOrigin || "";
const resolvedBaseUrl = apiBaseUrl === "" ? undefined : apiBaseUrl;

const baseApiParams = {
  credentials: "include" as const,
};
const refreshUrl = baseOrigin ? `${baseOrigin}/api/v1/refresh` : "/api/v1/refresh";
const customFetch = createAuthFetch(refreshUrl);

export const api = new Api({ baseUrl: resolvedBaseUrl, baseApiParams, customFetch });
export const loginApi = new Login({ baseUrl: resolvedBaseUrl, baseApiParams, customFetch });
export const usersApi = new Users({ baseUrl: resolvedBaseUrl, baseApiParams, customFetch });
export const refreshApi = new Refresh({ baseUrl: resolvedBaseUrl, baseApiParams });
