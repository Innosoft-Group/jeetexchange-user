import { BonusApplicantsResponse, GetBonusApplicantsQuery } from '@/types/bonus';
import apiSlice from './apiSlice';

export const bonusApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    getBonusApplicants: builder.query<BonusApplicantsResponse, GetBonusApplicantsQuery>({
      query: (params) => ({
        url: '/bonuses/applicants/list',
        method: 'GET',
        params,
      }),
      //   providesTags: ['BonusApplicants'],
    }),
  }),
});

export const { useGetBonusApplicantsQuery } = bonusApi;
