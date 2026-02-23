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
  DtoLoginUserRequest,
  RegisterCreateData,
  RegisterCreateError,
} from "./data-contracts";
import { ContentType, HttpClient, RequestParams } from "./http-client";

export class Register<
  SecurityDataType = unknown,
> extends HttpClient<SecurityDataType> {
  /**
   * @description Authenticate user and return JWT tokens
   *
   * @tags auth
   * @name RegisterCreate
   * @summary User registration
   * @request POST:/register
   */
  registerCreate = (request: DtoLoginUserRequest, params: RequestParams = {}) =>
    this.request<RegisterCreateData, RegisterCreateError>({
      path: `/register`,
      method: "POST",
      body: request,
      type: ContentType.Json,
      format: "json",
      ...params,
    });
}
