import apiSlice from './apiSlice';

export interface ResultItem {
  id?: string;
  eventId?: string;
  eventName?: string;
  marketName?: string;
  sport?: string;
  date?: string;
  createdAt?: string;
  [key: string]: any;
}

export interface ResultsResponse {
  success?: boolean;
  message?: string;
  data?: ResultItem[];
}

export interface ResultsQueryParams {
  date: 'today' | 'yesterday';
  sport?: string;
}

export const resultsApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    getResults: builder.query<ResultsResponse, ResultsQueryParams>({
      query: (params) => ({
        url: '/results',
        method: 'GET',
        params: { ...params, t: Date.now() },
      }),
    }),
  }),
});

export const { useGetResultsQuery } = resultsApi;
