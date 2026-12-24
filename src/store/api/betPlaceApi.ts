import { BetPlaceRequest } from '@/types/betPlace';
import apiSlice from './apiSlice';

export type BetOn = 'BACK' | 'LAY';

export interface BetPlaceResponse {
  message: string;
  data?: any;
}

export const betApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    placeBet: builder.mutation<BetPlaceResponse, BetPlaceRequest>({
      query: (body) => ({
        url: '/bet/place',
        method: 'POST',
        body,
      }),
      invalidatesTags: ['BooksetCalc', 'BetPlace'],
    }),
  }),
});

export const { usePlaceBetMutation } = betApi;
