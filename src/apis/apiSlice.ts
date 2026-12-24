import { RootState } from '@/store';
import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query';
import Cookies from 'js-cookie';

const baseQuery = fetchBaseQuery({
  baseUrl: import.meta.env.VITE_API_BASE_URL || '/api',
  prepareHeaders: (headers, { getState }) => {
    const token = (getState() as RootState).auth.accessToken;
    if (token) {
      headers.set('authorization', `Bearer ${token}`);
    }
    return headers;
  },
});

const baseQueryWithReauth = async (args: any, api: any, extraOptions: any) => {
  const result = await baseQuery(args, api, extraOptions);
  if (result.error && result.error.status === 401) {
    console.warn('Unauthorized! Logging out user...');
    Cookies.remove('admin_authToken');
    // setTimeout(() => {
    //   if (window.location.pathname === '/login') return;
    //   window.location.href = '/login';
    // }, 2000);
  }
  return result;
};

export const apiSlice = createApi({
  reducerPath: 'api',
  baseQuery: baseQueryWithReauth,
  refetchOnMountOrArgChange: true,
  keepUnusedDataFor: 0,
  tagTypes: [
    'UserDetails',
    'Auth',
    'FeatureFlags',
    'Competitions',
    'Events',
    'DepositWithdraw',
    'SystemSettings',
    'Affiliates',
    'CryptoWithdrawWallet',
    'WithdrawAccount',
  ],
  endpoints: () => ({}),
});

export const {
  util: { getRunningQueriesThunk },
} = apiSlice;
export default apiSlice;
