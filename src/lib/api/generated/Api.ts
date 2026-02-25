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
  DtoCreateAdminRequest,
  V1AdminUsersCreateData,
  V1AdminUsersCreateError,
  V1AdminUsersDetailData,
  V1AdminUsersDetailError,
  V1AdminUsersDetailParams,
  V1AdminUsersListData,
  V1AdminUsersListError,
  V1AdminUsersListParams,
} from "./data-contracts";
import { ContentType, HttpClient, RequestParams } from "./http-client";

export class Api<
  SecurityDataType = unknown,
> extends HttpClient<SecurityDataType> {
  /**
   * @description Create a new user with specific role (e.g., admin)
   *
   * @tags admin
   * @name V1AdminUsersCreate
   * @summary Create user as admin
   * @request POST:/api/v1/admin/users
   */
  v1AdminUsersCreate = (
    request: DtoCreateAdminRequest,
    params: RequestParams = {},
  ) =>
    this.request<V1AdminUsersCreateData, V1AdminUsersCreateError>({
      path: `/api/v1/admin/users`,
      method: "POST",
      body: request,
      type: ContentType.Json,
      format: "json",
      ...params,
    });
  /**
   * @description Get a single user with their stats and predictions (scans)
   *
   * @tags admin
   * @name V1AdminUsersDetail
   * @summary Get user by ID
   * @request GET:/api/v1/admin/users/{user_id}
   */
  v1AdminUsersDetail = (
    { userId, ...query }: V1AdminUsersDetailParams,
    params: RequestParams = {},
  ) =>
    this.request<V1AdminUsersDetailData, V1AdminUsersDetailError>({
      path: `/api/v1/admin/users/${userId}`,
      method: "GET",
      query: query,
      type: ContentType.Json,
      format: "json",
      ...params,
    });
  /**
   * @description Get paginated list of all users with their stats
   *
   * @tags admin
   * @name V1AdminUsersList
   * @summary Get users list
   * @request GET:/api/v1/admin/users
   */
  v1AdminUsersList = (
    query: V1AdminUsersListParams,
    params: RequestParams = {},
  ) =>
    this.request<V1AdminUsersListData, V1AdminUsersListError>({
      path: `/api/v1/admin/users`,
      method: "GET",
      query: query,
      type: ContentType.Json,
      format: "json",
      ...params,
    });
}
