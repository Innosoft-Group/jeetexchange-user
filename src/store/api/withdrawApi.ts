import {
  CryptoNetworkResponse,
  CryptoWalletResponse,
  PaymentAccountsResponse,
} from '@/types/withdraw';
import apiSlice from './apiSlice';
export interface AddCryptoWalletRequest {
  walletAddress: string;
  qrImage: string;
  networkId: number;
}

export interface GetAccountParms {
  page?: number;
  limit?: number;
}

export const paymentWithdrawApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    /* ---------- E-Wallet ---------- */
    createEwallet: builder.mutation<
      any,
      {
        paymentMode: string;
        accountType: string;
        number: string;
      }
    >({
      query: (body) => ({
        url: '/payment/ewallet',
        method: 'POST',
        body,
      }),
      invalidatesTags: ['WithdrawAccount'],
    }),

    /* ---------- Bank Account ---------- */
    createBankAccount: builder.mutation<
      any,
      {
        accountNumber: string;
        bankName: string;
        branchName: string;
        distict: string;
        accountHolder: string;
        iban: string;
      }
    >({
      query: (body) => ({
        url: '/bank',
        method: 'POST',
        body,
      }),
      invalidatesTags: ['WithdrawAccount'],
    }),

    /* ---------- User Payment Accounts ---------- */
    getUserPaymentAccounts: builder.query<PaymentAccountsResponse, void>({
      query: () => ({
        url: '/payment',
        method: 'GET',
        params: { t: Date.now() },
      }),
      providesTags: ['WithdrawAccount'],
    }),

    /* ---------- Delete Payment Account ---------- */
    deletePaymentAccount: builder.mutation<any, number>({
      query: (id) => ({
        url: `/payment/${id}`,
        method: 'DELETE',
      }),
      invalidatesTags: ['WithdrawAccount'],
    }),
    /* ---------- User bank Accounts ---------- */
    getUserBankAccounts: builder.query<PaymentAccountsResponse, GetAccountParms>({
      query: ({ page, limit }) => ({
        url: '/bank',
        method: 'GET',
        params: { page, limit, t: Date.now() },
      }),
      providesTags: ['WithdrawAccount'],
    }),
    /* ---------- Delete bank Account ---------- */
    deleteBankAccount: builder.mutation<any, number>({
      query: (id) => ({
        url: `/bank/${id}`,
        method: 'DELETE',
      }),
      invalidatesTags: ['WithdrawAccount'],
    }),
    /* ---------- Crypto Accounts ---------- */
    getCryptoAccounts: builder.query<CryptoWalletResponse, void>({
      query: () => ({
        url: '/crypto',
        method: 'GET',
        params: { t: Date.now() },
      }),
      providesTags: ['CryptoWithdrawWallet'],
    }),

    getCryptoNetwork: builder.query<CryptoNetworkResponse, void>({
      query: () => ({
        url: '/crypto/networks',
        method: 'GET',
        params: { t: Date.now() },
      }),
      // providesTags: ['CryptoWithdrawWallet'],
    }),

    addCryptoAccount: builder.mutation<void, AddCryptoWalletRequest>({
      query: (body) => ({
        url: '/crypto',
        method: 'POST',
        body,
      }),
      invalidatesTags: ['CryptoWithdrawWallet'],
    }),

    deleteCryptoAccount: builder.mutation({
      query: (id) => ({
        url: `/crypto/${id}`,
        method: 'DELETE',
      }),
      invalidatesTags: ['CryptoWithdrawWallet', 'DepositWithdraw'],
    }),
  }),
  overrideExisting: false,
});

export const {
  useCreateEwalletMutation,
  useCreateBankAccountMutation,
  useGetUserPaymentAccountsQuery,
  useDeletePaymentAccountMutation,
  useDeleteBankAccountMutation,
  useGetUserBankAccountsQuery,
  useGetCryptoAccountsQuery,
  useAddCryptoAccountMutation,
  useDeleteCryptoAccountMutation,
  useGetCryptoNetworkQuery,
} = paymentWithdrawApi;
