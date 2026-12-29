import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { BiLoaderCircle } from 'react-icons/bi';
import { Icons } from '@/utils/Icons';
import CustomInput from '@/components/common/CustomInput';
import { useLoginPage } from './hooks/useLogin';
import { useAppDispatch } from '@/hooks';
import { openModal } from '@/store/slices/modalSlice';

function Login() {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const from = (location.state as { from?: { pathname: string } } | null)?.from?.pathname || '/';

  const {
    form,
    handleLogin,
    handleDemoLogin,
    isLoading,
  } = useLoginPage({ onSuccess: () => navigate(from, { replace: true }) });

  const { control, handleSubmit } = form;

  return (
    <div
      className="relative flex min-h-screen w-full items-center justify-center bg-[#0b0a17] bg-cover bg-center px-4 py-10"
      style={{ backgroundImage: "url('/images/login-bg-ten.jpg')" }}
    >
      <div className="absolute inset-0 bg-black/70" />

      <div className="relative z-10 w-full max-w-[400px] rounded-2xl border-[1px] border-secondaryBg bg-[#18162A] px-6 py-8 shadow-2xl">
        <Link to="/" className="flex justify-center">
          <img src="/images/jeetexchange-logo.png" alt="logo" className="h-12 w-auto" />
        </Link>

        <div className="mt-6 flex flex-col items-center text-center">
          <span className="flex h-12 w-12 items-center justify-center rounded-full bg-secondaryBg text-[#18162A] [filter:var(--btn-dropshadow)]">
            <Icons.Key size={22} />
          </span>
          <h1 className="mt-3 text-xl font-bold text-white">Login To Continue</h1>
          <p className="mt-1 text-sm text-gray-300">Sign in to your Account</p>
        </div>

        <form onSubmit={handleSubmit(handleLogin)} className="mt-6 space-y-4">
          <CustomInput
            name="username"
            type="text"
            control={control}
            label="Username"
            labelClassName="text-white"
            inputClassName="!bg-white !text-black dark:!border-black autofill:shadow-[0_0_0_1000px_#fff_inset] autofill:![-webkit-text-fill-color:#000]"
            placeholder="Enter your username"
          />

          <CustomInput
            name="password"
            control={control}
            label="Password"
            labelClassName="text-white"
            inputClassName="!bg-white !text-black dark:!border-black autofill:shadow-[0_0_0_1000px_#fff_inset] autofill:![-webkit-text-fill-color:#000]"
            toggleIconClassName="text-black"
            type="password"
            placeholder="Enter your password"
          />

          {/* <div className="flex items-center justify-end">
            <button
              type="button"
              onClick={() => dispatch(openModal({ name: 'forgotPassword' }))}
              className="text-xs font-medium text-secondaryBg hover:underline"
            >
              Forgot your password?
            </button>
          </div> */}

          <button
            type="submit"
            disabled={isLoading}
            className="flex w-full items-center justify-center rounded-full border border-secondaryBg bg-[#111020] py-3 text-sm font-bold text-white [filter:var(--btn-dropshadow)] transition hover:bg-secondaryBg hover:text-[#18162A] disabled:opacity-60"
          >
            {isLoading ? <BiLoaderCircle className="animate-spin" size={20} /> : 'LOGIN'}
          </button>
          {/*
          <button
            type="button"
            onClick={handleDemoLogin}
            disabled={isLoading}
            className="flex w-full items-center justify-center rounded-full border border-secondaryBg py-2.5 text-sm font-semibold text-secondaryBg transition hover:bg-secondaryBg hover:text-[#18162A] disabled:opacity-60"
          >
            Demo Login
          </button> */}
        </form>

        {/* <div className="mt-6 text-center text-xs">
          <span className="text-gray-300">Don't have an account? </span>
          <button
            type="button"
            onClick={() => dispatch(openModal({ name: 'register' }))}
            className="font-semibold text-secondaryBg hover:underline"
          >
            Sign up
          </button>
        </div> */}
      </div>
    </div>
  );
}

export default Login;
