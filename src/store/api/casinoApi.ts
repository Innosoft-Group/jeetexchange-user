import { CasinoProviderResponse, CasinoRoundHistoryPayload, CasinoRoundHistoryResponse, CreateCasinoSessionRequest, CreateCasinoSessionResponse, GetCasinoGamesParams, GetCasinoGamesResponse } from '@/types/casino';
import { SEAMLESS_CASINO_PROVIDERS } from '@/utils/casinoProviders';
import { apiSlice } from './apiSlice';

const appendProvider = (params: URLSearchParams, provider?: string | string[]) => {
    if (!provider) return;
    if (Array.isArray(provider)) {
        provider.forEach((p) => p && params.append('provider', p));
    } else {
        params.append('provider', provider);
    }
};

export const casinoApi = apiSlice.injectEndpoints({
    endpoints: (builder) => ({
        getCasinoGames: builder.query<GetCasinoGamesResponse, GetCasinoGamesParams>({
            query: ({ search, provider, category, page, limit, userId, status } = {}) => {
                const params = new URLSearchParams();

                if (search) params.append('search', search);
                appendProvider(params, provider);
                if (category) params.append('category', category);
                if (page) params.append('page', page.toString());
                if (limit) params.append('limit', limit.toString());
                if (userId) params.append('userId', userId.toString());
                if (status) params.append('status', status);

                return {
                    url: `/casino/games${params.toString() ? `?${params.toString()}` : ''}`,
                    method: 'GET',
                    params: { t: Date.now() },
                };
            },
        }),

        getCasinoCategories: builder.query<
            { games: string[] },
            { search?: string; provider?: string | string[] }
        >({
            query: ({ search, provider } = {}) => {
                const params = new URLSearchParams();
                if (search) params.append('search', search);
                appendProvider(params, provider);

                return {
                    url: `/casino/category${params.toString() ? `?${params.toString()}` : ''}`,
                    method: 'GET',
                    params: { t: Date.now() },
                };
            },
            // providesTags: ['CasinoCategories'],
        }),

        getCasinoProviders: builder.query<
            CasinoProviderResponse,
            { search?: string; aggregator?: string; page?: number; limit?: number }
        >({
            query: ({ search, aggregator, page, limit } = {}) => {
                const params = new URLSearchParams();

                if (search) params.append('search', search);
                if (aggregator) params.append('aggregator', aggregator);
                if (page) params.append('page', page.toString());
                if (limit) params.append('limit', limit.toString());

                return {
                    url: `/casino/providers${params.toString() ? `?${params.toString()}` : ''}`,
                    method: 'GET',
                    params: { t: Date.now() },
                };
            },
            // providesTags: ['CasinoProviders'],
        }),

        getCasinoRoundHistory: builder.query<
            CasinoRoundHistoryResponse,
            CasinoRoundHistoryPayload
        >({
            query: ({ search, provider, status, fromDate, toDate, page = 1, limit = 10 }) => {
                const params = new URLSearchParams();

                if (search) params.append('search', search);
                if (provider) params.append('provider', provider);
                if (status) params.append('status', status);
                if (fromDate) params.append('fromDate', fromDate);
                if (toDate) params.append('toDate', toDate);
                params.append('page', page.toString());
                params.append('limit', limit.toString());

                return {
                    url: `/casino/round/history?${params.toString()}`,
                    method: 'GET',
                    params: { t: Date.now() },
                };
            },
            // providesTags: ['CasinoRoundHistory'],
        }),

        createCasinoSession: builder.mutation<
            CreateCasinoSessionResponse,
            CreateCasinoSessionRequest
        >({
            query: ({ id, platform, provider }) => ({
                url: provider && SEAMLESS_CASINO_PROVIDERS.includes(provider)
                    ? `/casino-seamless/create-session/${id}`
                    : `/casino/create-session/${id}`,
                method: 'POST',
                body: { platform },
            }),
            //   invalidatesTags: ['CasinoSession'],
        }),

    }),
    overrideExisting: false,
});

export const { useGetCasinoGamesQuery, useLazyGetCasinoGamesQuery, useGetCasinoCategoriesQuery, useGetCasinoProvidersQuery, useGetCasinoRoundHistoryQuery, useCreateCasinoSessionMutation } = casinoApi;
