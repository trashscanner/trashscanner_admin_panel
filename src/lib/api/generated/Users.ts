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

import {
  DeleteUsersData,
  DeleteUsersError,
  DtoChangePasswordRequest,
  DtoUpdateUserRequest,
  GetUsersData,
  GetUsersError,
  MeAvatarDeleteData,
  MeAvatarDeleteError,
  MeAvatarUpdateData,
  MeAvatarUpdateError,
  MeAvatarUpdatePayload,
  MeChangePasswordUpdateData,
  MeChangePasswordUpdateError,
  MeLogoutCreateData,
  MeLogoutCreateError,
  PatchUsersData,
  PatchUsersError,
} from "./data-contracts";
import { ContentType, HttpClient, RequestParams } from "./http-client";

export class Users<
  SecurityDataType = unknown,
> extends HttpClient<SecurityDataType> {
  /**
   * @description Delete the authenticated user's account
   *
   * @tags users
   * @name DeleteUsers
   * @summary Delete user account
   * @request DELETE:/users/me
   * @secure
   */
  deleteUsers = (params: RequestParams = {}) =>
    this.request<DeleteUsersData, DeleteUsersError>({
      path: `/users/me`,
      method: "DELETE",
      secure: true,
      type: ContentType.Json,
      ...params,
    });
  /**
   * @description Get user details by ID (requires authentication)
   *
   * @tags users
   * @name GetUsers
   * @summary Get user information
   * @request GET:/users/me
   * @secure
   */
  getUsers = (params: RequestParams = {}) =>
    this.request<GetUsersData, GetUsersError>({
      path: `/users/me`,
      method: "GET",
      secure: true,
      type: ContentType.Json,
      format: "json",
      ...params,
    });
  /**
   * @description Remove the avatar of the authenticated user
   *
   * @tags users
   * @name MeAvatarDelete
   * @summary Delete user avatar
   * @request DELETE:/users/me/avatar
   * @secure
   */
  meAvatarDelete = (params: RequestParams = {}) =>
    this.request<MeAvatarDeleteData, MeAvatarDeleteError>({
      path: `/users/me/avatar`,
      method: "DELETE",
      secure: true,
      type: ContentType.Json,
      ...params,
    });
  /**
   * @description Upload and set a new avatar for the authenticated user
   *
   * @tags users
   * @name MeAvatarUpdate
   * @summary Set user avatar
   * @request PUT:/users/me/avatar
   * @secure
   */
  meAvatarUpdate = (data: MeAvatarUpdatePayload, params: RequestParams = {}) =>
    this.request<MeAvatarUpdateData, MeAvatarUpdateError>({
      path: `/users/me/avatar`,
      method: "PUT",
      body: data,
      secure: true,
      type: ContentType.FormData,
      format: "json",
      ...params,
    });
  /**
   * @description Change the password of the authenticated user
   *
   * @tags users
   * @name MeChangePasswordUpdate
   * @summary Change user password
   * @request PUT:/users/me/change-password
   * @secure
   */
  meChangePasswordUpdate = (
    changePasswordRequest: DtoChangePasswordRequest,
    params: RequestParams = {},
  ) =>
    this.request<MeChangePasswordUpdateData, MeChangePasswordUpdateError>({
      path: `/users/me/change-password`,
      method: "PUT",
      body: changePasswordRequest,
      secure: true,
      type: ContentType.Json,
      ...params,
    });
  /**
   * @description Revoke all tokens for the authenticated user
   *
   * @tags users
   * @name MeLogoutCreate
   * @summary Logout user
   * @request POST:/users/me/logout
   * @secure
   */
  meLogoutCreate = (params: RequestParams = {}) =>
    this.request<MeLogoutCreateData, MeLogoutCreateError>({
      path: `/users/me/logout`,
      method: "POST",
      secure: true,
      type: ContentType.Json,
      ...params,
    });
  /**
   * @description Update user
   *
   * @tags users
   * @name PatchUsers
   * @summary Update user
   * @request PATCH:/users/me
   * @secure
   */
  patchUsers = (
    updateUserRequest: DtoUpdateUserRequest,
    params: RequestParams = {},
  ) =>
    this.request<PatchUsersData, PatchUsersError>({
      path: `/users/me`,
      method: "PATCH",
      body: updateUserRequest,
      secure: true,
      type: ContentType.Json,
      format: "json",
      ...params,
    });
}
