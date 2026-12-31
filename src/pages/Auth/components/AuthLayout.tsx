import React from 'react';
import { Link } from 'react-router-dom';

interface AuthLayoutProps {
  icon: React.ReactNode;
  title: string;
  subtitle: string;
  children: React.ReactNode;
}

/** Shared dark card for login, sign up and forgot password. Always dark, whatever the site theme. */
const AuthLayout = ({ icon, title, subtitle, children }: AuthLayoutProps) => (
  <div
    className="relative flex min-h-screen w-full items-center justify-center bg-[#0b0a17] bg-cover bg-center px-4 py-10"
    style={{ backgroundImage: "url('/images/login-bg-ten.jpg')" }}
  >
    <div className="absolute inset-0 bg-black/70" />

    <div className="auth-panel dark relative z-10 w-full max-w-[400px] rounded-2xl border-[1px] border-secondaryBg bg-[#18162A] px-6 py-8 shadow-2xl">
      <Link to="/" className="flex justify-center">
        <img src="/images/jeetexchange-logo.png" alt="logo" className="h-12 w-auto" />
      </Link>

      <div className="mt-6 flex flex-col items-center text-center">
        <span className="flex h-12 w-12 items-center justify-center rounded-full bg-secondaryBg text-[#18162A] [filter:var(--btn-dropshadow)]">
          {icon}
        </span>
        <h1 className="mt-3 text-xl font-bold text-white">{title}</h1>
        <p className="mt-1 text-sm text-gray-300">{subtitle}</p>
      </div>

      {children}
    </div>
  </div>
);

export default AuthLayout;
