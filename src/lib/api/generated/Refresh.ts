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

import { RefreshCreateData, RefreshCreateError } from "./data-contracts";
import { ContentType, HttpClient, RequestParams } from "./http-client";

export class Refresh<
  SecurityDataType = unknown,
> extends HttpClient<SecurityDataType> {
  /**
   * @description Get new access token using refresh token
   *
   * @tags auth
   * @name RefreshCreate
   * @summary Refresh access token
   * @request POST:/refresh
   */
  refreshCreate = (params: RequestParams = {}) =>
    this.request<RefreshCreateData, RefreshCreateError>({
      path: `/refresh`,
      method: "POST",
      type: ContentType.Json,
      ...params,
    });
}
