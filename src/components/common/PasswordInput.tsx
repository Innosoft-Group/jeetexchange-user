import React, { useState } from 'react';
import { UseFormRegisterReturn } from 'react-hook-form';
import { FaEye } from 'react-icons/fa6';
import { FaEyeSlash } from 'react-icons/fa6';

interface PasswordInputProps {
  label: string;
  registration: UseFormRegisterReturn;
  error?: string;
  autoComplete?: string;
  onPaste?: React.ClipboardEventHandler<HTMLInputElement>;
}

const EyeIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="15"
    height="15"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
    <circle cx="12" cy="12" r="3" />
  </svg>
);

const EyeOffIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="15"
    height="15"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24" />
    <line x1="1" y1="1" x2="23" y2="23" />
  </svg>
);

const PasswordInput: React.FC<PasswordInputProps> = ({
  label,
  registration,
  error,
  autoComplete,
  onPaste,
}) => {
  const [show, setShow] = useState(false);

  return (
    <div>
      <div
        className={`relative border ${error ? 'border-red-500' : 'border-black dark:border-white'} bg-white dark:bg-transparent px-2 pt-1 pb-1 pr-8 rounded-[6px]`}
      >
        <label className="text-[11px] text-black dark:text-white leading-none block">{label}</label>
        <input
          {...registration}
          type={show ? 'text' : 'password'}
          autoComplete={autoComplete}
          maxLength={20}
          onPaste={onPaste}
          onKeyDown={(e) => e.key === ' ' && e.preventDefault()}
          className="w-full text-[12px] text-black dark:text-white outline-none bg-transparent mt-0.5"
        />
        <button
          type="button"
          tabIndex={-1}
          onClick={() => setShow((v) => !v)}
          className="absolute right-2 top-1/2 -translate-y-1/2 text-black dark:text-white hover:text-gray-800 dark:hover:text-white"
        >
          {show ? <FaEye /> : <FaEyeSlash />}
        </button>
      </div>
      {error && <p className="text-[11px] text-red-500 mt-0.5">{error}</p>}
    </div>
  );
};

export default PasswordInput;
