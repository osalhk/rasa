import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import { API_BASE_URL } from './config';

/**
 * Single RTK Query API slice. Features add their own endpoints with
 * `baseApi.injectEndpoints`, so the store only registers one reducer/middleware.
 */
export const baseApi = createApi({
  reducerPath: 'api',
  baseQuery: fetchBaseQuery({ baseUrl: API_BASE_URL }),
  endpoints: () => ({}),
});
