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
  PredictionsCreateData,
  PredictionsCreateError,
  PredictionsCreatePayload,
  PredictionsDetailData,
  PredictionsDetailError,
  PredictionsDetailParams,
  PredictionsListData,
  PredictionsListError,
  PredictionsListParams,
} from "./data-contracts";
import { ContentType, HttpClient, RequestParams } from "./http-client";

export class Predictions<
  SecurityDataType = unknown,
> extends HttpClient<SecurityDataType> {
  /**
   * @description Start a new prediction for a user
   *
   * @tags predictions
   * @name PredictionsCreate
   * @summary Start a new prediction
   * @request POST:/predictions
   * @secure
   */
  predictionsCreate = (
    data: PredictionsCreatePayload,
    params: RequestParams = {},
  ) =>
    this.request<PredictionsCreateData, PredictionsCreateError>({
      path: `/predictions`,
      method: "POST",
      body: data,
      secure: true,
      type: ContentType.FormData,
      format: "json",
      ...params,
    });
  /**
   * @description Get a prediction by ID
   *
   * @tags predictions
   * @name PredictionsDetail
   * @summary Get a prediction
   * @request GET:/predictions/{PredictionID}
   * @secure
   */
  predictionsDetail = (
    { predictionId, ...query }: PredictionsDetailParams,
    params: RequestParams = {},
  ) =>
    this.request<PredictionsDetailData, PredictionsDetailError>({
      path: `/predictions/${predictionId}`,
      method: "GET",
      secure: true,
      type: ContentType.Json,
      format: "json",
      ...params,
    });
  /**
   * @description Get a list of predictions for a user
   *
   * @tags predictions
   * @name PredictionsList
   * @summary Get a list of predictions
   * @request GET:/predictions
   * @secure
   */
  predictionsList = (
    query: PredictionsListParams,
    params: RequestParams = {},
  ) =>
    this.request<PredictionsListData, PredictionsListError>({
      path: `/predictions`,
      method: "GET",
      query: query,
      secure: true,
      type: ContentType.Json,
      format: "json",
      ...params,
    });
}
