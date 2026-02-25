/* eslint-disable */
/* tslint:disable */
// @ts-nocheck
/*
 * ---------------------------------------------------------------
 * ## THIS FILE WAS GENERATED VIA SWAGGER-TYPESCRIPT-API        ##
 * ##                                                           ##
 * ## AUTHOR: acacode                                           ##
 * ## SOURCE: https://github.com/acacode/swagger-typescript-api ##
 * ---------------------------------------------------------------
 */

export type DeleteUsersData = any;

export type DeleteUsersError =
  | ErrlocalErrUnauthorized
  | ErrlocalErrForbidden
  | ErrlocalErrNotFound
  | ErrlocalErrInternal;

export interface DtoAdminUserDetailResponse {
  avatar?: string;
  created_at?: string;
  deleted?: boolean;
  id?: string;
  last_login_at?: string;
  limit?: number;
  login?: string;
  name?: string;
  offset?: number;
  predictions?: DtoPredictionResponse[];
  role?: ModelsRole;
  stat?: DtoStatResponse;
  updated_at?: string;
}

export interface DtoAdminUserListResponse {
  limit?: number;
  offset?: number;
  total_count?: number;
  users?: DtoAdminUserResponse[];
}

export interface DtoAdminUserResponse {
  avatar?: string;
  created_at?: string;
  deleted?: boolean;
  id?: string;
  last_login_at?: string;
  login?: string;
  name?: string;
  role?: ModelsRole;
  stat?: DtoStatResponse;
  updated_at?: string;
}

export interface DtoAuthRequest {
  login?: string;
  password?: string;
}

export interface DtoAuthResponse {
  user?: {
    id?: string;
    login?: string;
  };
}

export interface DtoChangePasswordRequest {
  /**
   * @minLength 8
   * @maxLength 64
   */
  new_password: string;
  /**
   * @minLength 8
   * @maxLength 64
   */
  old_password: string;
}

export interface DtoCreateAdminRequest {
  /**
   * @minLength 3
   * @maxLength 50
   */
  login: string;
  /**
   * @minLength 2
   * @maxLength 100
   */
  name: string;
  /** @minLength 8 */
  password: string;
  role: ModelsRole;
}

export interface DtoLoginUserRequest {
  /**
   * @minLength 3
   * @maxLength 32
   */
  login: string;
  /**
   * @minLength 3
   * @maxLength 64
   */
  name?: string;
  /**
   * @minLength 8
   * @maxLength 64
   */
  password: string;
}

export interface DtoPredictionResponse {
  created_at?: string;
  error?: string;
  id?: string;
  result?: ModelsPredictionResult;
  scan_key?: string;
  status?: ModelsPredictionStatus;
  updated_at?: string;
  user_id?: string;
}

export interface DtoStatResponse {
  created_at?: string;
  files_scanned?: number;
  id?: string;
  last_scanned_at?: string;
  rating?: number;
  status?: ModelsUserStatus;
  total_weight?: number;
  trash_by_types?: Record<string, number>;
  updated_at?: string;
}

export interface DtoUpdateUserRequest {
  /**
   * @minLength 3
   * @maxLength 64
   */
  name: string;
}

export interface DtoUploadAvatarResponse {
  /** @example "http://localhost:9000/trashscanner-images/user-id/avatars/avatar.jpg" */
  avatar_url?: string;
}

export interface DtoUserResponse {
  avatar?: string;
  created_at?: string;
  id?: string;
  last_login_at?: string;
  login?: string;
  name?: string;
  role?: ModelsRole;
  stat?: ModelsStat;
  updated_at?: string;
}

export interface ErrlocalErrBadRequest {
  details?: Record<string, any>;
  message?: string;
  system?: string;
}

export interface ErrlocalErrConflict {
  details?: Record<string, any>;
  message?: string;
  system?: string;
}

export interface ErrlocalErrForbidden {
  details?: Record<string, any>;
  message?: string;
  system?: string;
}

export interface ErrlocalErrInternal {
  details?: Record<string, any>;
  message?: string;
  system?: string;
}

export interface ErrlocalErrNotFound {
  details?: Record<string, any>;
  message?: string;
  system?: string;
}

export interface ErrlocalErrUnauthorized {
  details?: Record<string, any>;
  message?: string;
  system?: string;
}

export type GetUsersData = DtoUserResponse;

export type GetUsersError =
  | ErrlocalErrUnauthorized
  | ErrlocalErrForbidden
  | ErrlocalErrNotFound
  | ErrlocalErrInternal;

export type HealthListData = boolean;

export type HealthListError = ErrlocalErrInternal;

export type LoginCreateData = DtoAuthResponse;

export type LoginCreateError =
  | ErrlocalErrBadRequest
  | ErrlocalErrUnauthorized
  | ErrlocalErrInternal;

export type MeAvatarDeleteData = any;

export type MeAvatarDeleteError =
  | ErrlocalErrBadRequest
  | ErrlocalErrUnauthorized
  | ErrlocalErrForbidden
  | ErrlocalErrNotFound
  | ErrlocalErrInternal;

export type MeAvatarUpdateData = DtoUploadAvatarResponse;

export type MeAvatarUpdateError =
  | ErrlocalErrBadRequest
  | ErrlocalErrUnauthorized
  | ErrlocalErrInternal;

export interface MeAvatarUpdatePayload {
  /**
   * Avatar image file (JPEG or PNG, max 10MB)
   * @format binary
   */
  avatar: File;
}

export type MeChangePasswordUpdateData = any;

export type MeChangePasswordUpdateError =
  | ErrlocalErrBadRequest
  | ErrlocalErrUnauthorized
  | ErrlocalErrForbidden
  | ErrlocalErrNotFound
  | ErrlocalErrInternal;

export type MeLogoutCreateData = any;

export type MeLogoutCreateError =
  | ErrlocalErrUnauthorized
  | ErrlocalErrForbidden
  | ErrlocalErrNotFound
  | ErrlocalErrInternal;

export type ModelsPredictionResult = Record<string, number>;

export enum ModelsPredictionStatus {
  PredictionProcessingStatus = "processing",
  PredictionCompletedStatus = "completed",
  PredictionFailedStatus = "failed",
}

export enum ModelsRole {
  RoleAdmin = "admin",
  RoleUser = "user",
  RoleAnonymous = "anonymous",
}

export interface ModelsStat {
  created_at?: string;
  files_scanned?: number;
  id?: string;
  last_scanned_at?: string;
  rating?: number;
  status?: ModelsUserStatus;
  total_weight?: number;
  trash_by_types?: Record<string, number>;
  updated_at?: string;
}

export enum ModelsUserStatus {
  /** Новичок 0 */
  UserStatusNewbie = "newbie",
  /** Эко-разведчик 100+ */
  UserStatusEcoScout = "eco_scout",
  /** Зеленый страж 300+ */
  UserStatusGreenGuard = "green_guard",
  /** Эко-воин 500+ */
  UserStatusEcoWarrior = "eco_warrior",
  /** Герой природы 1000+ */
  UserStatusNatureHero = "nature_hero",
  /** Защитник Земли 1500+ */
  UserStatusEarthDefend = "earth_defender",
  /** Эко-чемпион 3000+ */
  UserStatusEcoChampion = "eco_champion",
  /** Хранитель планеты 5000+ */
  UserStatusPlanetGuard = "planet_guardian",
  /** Эко-легенда 10000+ */
  UserStatusEcoLegend = "eco_legend",
}

export type PatchUsersData = DtoUserResponse;

export type PatchUsersError =
  | ErrlocalErrUnauthorized
  | ErrlocalErrForbidden
  | ErrlocalErrNotFound
  | ErrlocalErrInternal;

export type PredictionsCreateData = DtoPredictionResponse;

export type PredictionsCreateError =
  | ErrlocalErrUnauthorized
  | ErrlocalErrForbidden
  | ErrlocalErrNotFound
  | ErrlocalErrInternal;

export interface PredictionsCreatePayload {
  /**
   * File to upload
   * @format binary
   */
  scan: File;
}

export type PredictionsDetailData = DtoPredictionResponse;

export type PredictionsDetailError =
  | ErrlocalErrUnauthorized
  | ErrlocalErrForbidden
  | ErrlocalErrNotFound
  | ErrlocalErrInternal;

export interface PredictionsDetailParams {
  /** Prediction ID UUID format */
  predictionId: string;
}

export type PredictionsListData = DtoPredictionResponse[];

export type PredictionsListError =
  | ErrlocalErrUnauthorized
  | ErrlocalErrForbidden
  | ErrlocalErrInternal;

export interface PredictionsListParams {
  /** Limit */
  limit?: number;
  /** Offset */
  offset?: number;
}

export type RefreshCreateData = any;

export type RefreshCreateError =
  | ErrlocalErrBadRequest
  | ErrlocalErrUnauthorized
  | ErrlocalErrInternal;

export type RegisterCreateData = DtoAuthResponse;

export type RegisterCreateError =
  | ErrlocalErrBadRequest
  | ErrlocalErrUnauthorized
  | ErrlocalErrInternal;

export type V1AdminUsersCreateData = DtoUserResponse;

export type V1AdminUsersCreateError =
  | ErrlocalErrBadRequest
  | ErrlocalErrUnauthorized
  | ErrlocalErrForbidden
  | ErrlocalErrConflict
  | ErrlocalErrInternal;

export type V1AdminUsersDetailData = DtoAdminUserDetailResponse;

export type V1AdminUsersDetailError =
  | ErrlocalErrBadRequest
  | ErrlocalErrUnauthorized
  | ErrlocalErrForbidden
  | ErrlocalErrNotFound
  | ErrlocalErrInternal;

export interface V1AdminUsersDetailParams {
  /**
   * Predictions limit
   * @default 100
   */
  limit?: number;
  /**
   * Predictions offset
   * @default 0
   */
  offset?: number;
  /** User ID (UUID) */
  userId: string;
}

export type V1AdminUsersListData = DtoAdminUserListResponse;

export type V1AdminUsersListError =
  | ErrlocalErrBadRequest
  | ErrlocalErrUnauthorized
  | ErrlocalErrForbidden
  | ErrlocalErrInternal;

export interface V1AdminUsersListParams {
  /**
   * Limit
   * @default 100
   */
  limit?: number;
  /**
   * Offset
   * @default 0
   */
  offset?: number;
}
