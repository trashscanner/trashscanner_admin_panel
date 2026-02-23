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

import { HealthListData, HealthListError } from "./data-contracts";
import { HttpClient, RequestParams } from "./http-client";

export class Health<
  SecurityDataType = unknown,
> extends HttpClient<SecurityDataType> {
  /**
   * @description Check server health
   *
   * @tags health
   * @name HealthList
   * @summary Health check
   * @request GET:/health
   */
  healthList = (params: RequestParams = {}) =>
    this.request<HealthListData, HealthListError>({
      path: `/health`,
      method: "GET",
      format: "json",
      ...params,
    });
}
