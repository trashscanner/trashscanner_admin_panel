import type {
  DtoAdminUserDetailResponse,
  DtoAdminUserListResponse,
  DtoAdminUserResponse,
  DtoAuthRequest,
  DtoAuthResponse,
  DtoPredictionResponse,
  DtoStatResponse,
  DtoUserResponse,
  ModelsPredictionResult,
  ModelsRole,
  ModelsUserStatus,
} from "@/lib/api/generated/data-contracts";
export { ModelsPredictionStatus } from "@/lib/api/generated/data-contracts";

export type Role = ModelsRole;
export type UserStatus = ModelsUserStatus;
export type StatResponse = DtoStatResponse;
export type AdminUserResponse = DtoAdminUserResponse;
export type AdminUserListResponse = DtoAdminUserListResponse;
export type AdminUserDetailResponse = DtoAdminUserDetailResponse;
export type PredictionResponse = DtoPredictionResponse;
export type PredictionResult = ModelsPredictionResult;
export type AuthRequest = DtoAuthRequest;
export type AuthResponse = DtoAuthResponse;
export type UserResponse = DtoUserResponse;
