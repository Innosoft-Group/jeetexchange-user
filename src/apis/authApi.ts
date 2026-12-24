import apiSlice from '@/store/api/apiSlice';
import { RegisterResponse } from '@/types/user';

export const authApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    sendOtp: builder.mutation<
      { message: string },
      { mobile: string; type: string; country: string | undefined }
    >({
      query: (body) => ({
        url: '/auth/send-code',
        method: 'POST',
        body,
      }),
    }),

    registerUser: builder.mutation<
      RegisterResponse,
      {
        username: string;
        password: string;
        dialCode: string;
        mobile: string;
        country: string | undefined;
        mobileVerificationCode: string;
        referralCode?: string;
      }
    >({
      query: (body) => ({
        url: '/auth/register',
        method: 'POST',
        body,
      }),
    }),
    // Login
    login: builder.mutation<
      {
        accessToken: string;
        user: any;
        passwordChanged: Boolean;
        isSelfRegistered: boolean;
        createdBy: string;
        role: {
          id: number;
          name: string;
        };
      },
      {
        username: string;
        password: string;
        device: string;
      }
    >({
      query: (body) => ({
        url: '/auth/login',
        method: 'POST',
        body,
      }),
    }),

    //logout
    logout: builder.mutation<any, void>({
      query: () => ({
        url: '/auth/logout',
        method: 'POST',
      }),
    }),

    // forgot password
    forgotPassword: builder.mutation<{ success: boolean; message: string }, { mobile: string }>({
      query: (body) => ({
        url: '/auth/forgot-password',
        method: 'POST',
        body,
      }),
    }),

    // reset password
    resetPassword: builder.mutation<
      { success: boolean; message: string },
      { code: string; newPassword: string; mobile: string }
    >({
      query: (body) => ({
        url: '/auth/reset-password',
        method: 'POST',
        body,
      }),
    }),

    // change password
    changePassword: builder.mutation({
      query: (body: { oldPassword: string; newPassword: string }) => ({
        url: '/users/me/change-password',
        method: 'POST',
        body,
      }),
    }),
    //Demo Login
    demoLogin: builder.mutation<any, void>({
      query: () => ({
        url: '/auth/demo/login',
        method: 'POST',
      }),
    }),
  }),
});

export const {
  useSendOtpMutation,
  useRegisterUserMutation,
  useLoginMutation,
  useLogoutMutation,
  useForgotPasswordMutation,
  useResetPasswordMutation,
  useChangePasswordMutation,
  useDemoLoginMutation,
} = authApi;
