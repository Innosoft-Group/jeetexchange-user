import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { BiLoaderCircle } from 'react-icons/bi';
import { Icons } from '@/utils/Icons';
import CustomInput from '@/components/common/CustomInput';
import { useLoginPage } from './hooks/useLogin';
import AuthLayout from './components/AuthLayout';
import { authInputClass, authLabelClass, authSubmitClass } from './components/authStyles';

function Login() {
  const navigate = useNavigate();
  const location = useLocation();
  const from = (location.state as { from?: { pathname: string } } | null)?.from?.pathname || '/';

  const { form, handleLogin, handleDemoLogin, isLoading } = useLoginPage({
    onSuccess: () => navigate(from, { replace: true }),
  });

  const { control, handleSubmit } = form;

  return (
    <AuthLayout
      icon={<Icons.Key size={22} />}
      title="Login To Continue"
      subtitle="Sign in to your Account"
    >
      <form onSubmit={handleSubmit(handleLogin)} className="mt-6 space-y-4">
        <CustomInput
          name="username"
          type="text"
          control={control}
          label="Username"
          labelClassName={authLabelClass}
          inputClassName={authInputClass}
          placeholder="Enter your username"
        />

        <CustomInput
          name="password"
          control={control}
          label="Password"
          labelClassName={authLabelClass}
          inputClassName={authInputClass}
          toggleIconClassName="text-black"
          type="password"
          placeholder="Enter your password"
        />

        <div className="flex items-center justify-end">
          <Link
            to="/forgot-password"
            className="text-xs font-medium text-secondaryBg hover:underline"
          >
            Forgot your password?
          </Link>
        </div>

        <button type="submit" disabled={isLoading} className={authSubmitClass}>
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

      <div className="mt-6 text-center text-xs">
        <span className="text-gray-300">Don't have an account? </span>
        <Link to="/signup" className="font-semibold text-secondaryBg hover:underline">
          Sign up
        </Link>
      </div>
    </AuthLayout>
  );
}

export default Login;
