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
  DtoAuthRequest,
  LoginCreateData,
  LoginCreateError,
} from "./data-contracts";
import { ContentType, HttpClient, RequestParams } from "./http-client";

export class Login<
  SecurityDataType = unknown,
> extends HttpClient<SecurityDataType> {
  /**
   * @description Authenticate user and return JWT tokens
   *
   * @tags auth
   * @name LoginCreate
   * @summary User login
   * @request POST:/login
   */
  loginCreate = (request: DtoAuthRequest, params: RequestParams = {}) =>
    this.request<LoginCreateData, LoginCreateError>({
      path: `/login`,
      method: "POST",
      body: request,
      type: ContentType.Json,
      format: "json",
      ...params,
    });
}
