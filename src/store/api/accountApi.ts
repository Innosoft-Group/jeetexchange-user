import { apiSlice } from './apiSlice';
import type {
  AddBankAccountRequest,
  AddBankAccountResponse,
  AddUPIAccountRequest,
  AddUPIAccountResponse,
  BankAccountsResponse,
  CreateDepositWithdrawResponse,
  CreateUpiTransactionResponse,
  DeleteAccountResponse,
  DepositAccountResponse,
  DepositWithdrawQueryParams,
  DepositWithdrawRequest,
  DepositWithdrawResponse,
  UpiAccountResponse,
  UploadFileResponse,
} from '../../types/account';

export const accountApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    addBankAccount: builder.mutation<AddBankAccountResponse, AddBankAccountRequest>({
      query: (body) => ({
        url: '/bank',
        method: 'POST',
        body,
      }),
      invalidatesTags: ['Account'],
    }),
    addUpiAccount: builder.mutation<AddUPIAccountResponse, AddUPIAccountRequest>({
      query: (body) => ({
        url: '/upi',
        method: 'POST',
        body,
      }),
      invalidatesTags: ['Account'],
    }),
    depositWithdrawRequest: builder.mutation<
      CreateDepositWithdrawResponse | CreateUpiTransactionResponse,
      DepositWithdrawRequest
    >({
      query: ({ method, ...body }) => ({
        url: `/${method}/deposit-withdraw-request`,
        method: 'POST',
        body,
      }),
      invalidatesTags: ['Account', 'User'],
    }),
    deleteAccount: builder.mutation<DeleteAccountResponse, { id: string; type: 'upi' | 'bank' }>({
      query: ({ id, type }) => ({
        url: `/${type}/${id}`,
        method: 'DELETE',
      }),
      invalidatesTags: ['Account'],
    }),
    getBankAccount: builder.query<BankAccountsResponse, void>({
      query: () => ({
        url: '/bank',
        method: 'GET',
      }),
      providesTags: ['Account'],
    }),
    getUpiAccount: builder.query<UpiAccountResponse, void>({
      query: () => ({
        url: '/upi',
        method: 'GET',
      }),
      providesTags: ['Account'],
    }),
    getDepositWithdraw: builder.query<DepositWithdrawResponse, DepositWithdrawQueryParams>({
      query: (params) => ({
        url: '/banker/my-deposit-withdraw',
        method: 'GET',
        params,
      }),
      providesTags: ['Account'],
    }),
    uploadFile: builder.mutation<UploadFileResponse, File>({
      query: (file) => {
        const formData = new FormData();
        formData.append('file', file);

        return {
          url: '/upload',
          method: 'POST',
          body: formData,
        };
      },
      invalidatesTags: ['Account'],
    }),
    getDepositAccounts: builder.query<DepositAccountResponse, void>({
      query: () => ({
        url: '/banker/show-account',
        method: 'GET',
      }),
      providesTags: ['Account'],
    }),
  }),
});

export const {
  useAddBankAccountMutation,
  useAddUpiAccountMutation,
  useDeleteAccountMutation,
  useDepositWithdrawRequestMutation,
  useGetBankAccountQuery,
  useGetDepositAccountsQuery,
  useGetDepositWithdrawQuery,
  useGetUpiAccountQuery,
  useUploadFileMutation,
} = accountApi;
