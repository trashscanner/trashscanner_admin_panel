import type {
  DtoAdminUserListResponse,
  DtoAdminUserResponse,
  DtoAuthRequest,
  DtoAuthResponse,
  DtoStatResponse,
  DtoUserResponse,
  ModelsRole,
  ModelsUserStatus,
} from "@/lib/api/generated/data-contracts";

export type Role = ModelsRole;
export type UserStatus = ModelsUserStatus;
export type StatResponse = DtoStatResponse;
export type AdminUserResponse = DtoAdminUserResponse;
export type AdminUserListResponse = DtoAdminUserListResponse;
export type AuthRequest = DtoAuthRequest;
export type AuthResponse = DtoAuthResponse;
export type UserResponse = DtoUserResponse;
