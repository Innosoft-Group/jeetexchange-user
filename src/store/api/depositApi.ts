import {
  ActiveBankerResponse,
  CreateAccountDepositReq,
  CreateCryptoDepositWithdrawPayload,
  CreateDepositWithdrawReq,
  MyDepositWithdrawResponse,
} from '@/types/deposit';
import apiSlice from './apiSlice';

export const depositWithdrawApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    /* -------- Active Banker -------- */
    getActiveBanker: builder.query<ActiveBankerResponse, void>({
      query: () => ({
        url: '/banker/show-account',
        method: 'GET',
        params: { t: Date.now() },
      }),
    }),

    /* -------- Normal Deposit / Withdraw -------- */
    createDepositWithdrawRequest: builder.mutation<any, CreateDepositWithdrawReq>({
      query: (body) => ({
        url: '/payment/deposit-withdraw-request',
        method: 'POST',
        body,
      }),
      invalidatesTags: ['DepositWithdraw'],
    }),

    createAccountDepositRequest: builder.mutation<any, CreateAccountDepositReq>({
      query: (body) => ({
        url: '/bank/deposit-withdraw-request',
        method: 'POST',
        body,
      }),
      invalidatesTags: ['DepositWithdraw'],
    }),

    /* -------- Crypto Deposit / Withdraw -------- */
    createCryptoDepositWithdrawRequest: builder.mutation<any, CreateCryptoDepositWithdrawPayload>({
      query: (body) => ({
        url: '/crypto/deposit-withdraw-request',
        method: 'POST',
        body,
      }),
      invalidatesTags: ['DepositWithdraw', 'Account'],
    }),

    /* -------- History -------- */
    getMyDepositWithdraw: builder.query<MyDepositWithdrawResponse, any>({
      query: ({
        fromDate,
        toDate,
        page,
        limit,
        status,
        type,
        isCrypto,
        isWallet,
        isBank,
        search,
      } = {}) => {
        const params = new URLSearchParams();

        if (fromDate) params.append('fromDate', fromDate);
        if (toDate) params.append('toDate', toDate);
        if (page) params.append('page', String(page));
        if (limit) params.append('limit', String(limit));
        if (status) params.append('status', status);
        if (type) params.append('type', type);
        if (isCrypto !== undefined) params.append('isCrypto', String(isCrypto));
        if (isWallet !== undefined) params.append('isWallet', String(isWallet));
        if (isBank !== undefined) params.append('isBank', String(isBank));
        if (search) params.append('search', search);

        return {
          url: `/banker/my-deposit-withdraw${params.toString() ? `?${params.toString()}` : ''}`,
          method: 'GET',
          params: { t: Date.now() },
        };
      },
      providesTags: ['DepositWithdraw', 'Account'],
    }),
  }),
});

export const {
  useGetActiveBankerQuery,
  useCreateDepositWithdrawRequestMutation,
  useCreateCryptoDepositWithdrawRequestMutation,
  useGetMyDepositWithdrawQuery,
  useCreateAccountDepositRequestMutation,
} = depositWithdrawApi;
