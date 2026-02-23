import type { AuthRequest, UserResponse } from "@/lib/api/types";
import { loginApi, usersApi } from "@/lib/api/sdk";

export type SessionState = {
  user: UserResponse | null;
  loading: boolean;
};

export async function login(payload: AuthRequest) {
  const response = await loginApi.loginCreate(payload, { credentials: "include" });
  return response.data;
}

export async function fetchMe() {
  const response = await usersApi.getUsers({ credentials: "include" });
  return response.data as UserResponse;
}

export async function logout() {
  const response = await usersApi.meLogoutCreate({ credentials: "include" });
  return response.data;
}
