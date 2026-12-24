import React from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import DepositHistorySection from './components/DepositHistorySection';
import DepositMethodSection from './components/DepositMethodSection';
import { Icons } from '@/utils/Icons';

type DepositMethod = 'upi' | 'bank' | 'crypto';

const getDepositMethod = (value: string | null): DepositMethod | null => {
  if (value === 'upi' || value === 'bank' || value === 'crypto') return value;
  return null;
};

const DepositHeader = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const method = getDepositMethod(searchParams.get('type'));
  const title = method
    ? `Deposit / ${method === 'upi' ? 'UPI' : method === 'crypto' ? 'CRYPTO' : 'Bank'}`
    : 'Deposit';

  return (
    <div
      className="flex items-center gap-2 px-3 py-1.5 text-black font-semibold text-sm"
      style={{ background: 'linear-gradient(#fec733, #fbac40)' }}
    >
      {method ? (
        <button
          type="button"
          onClick={() => navigate('/deposit')}
          className="w-6 h-6 flex items-center justify-center rounded-full"
          style={{ background: 'linear-gradient(180deg, #fec733, #253926)' }}
        >
          <Icons.chevronBack className="w-4 h-4 text-white" />
        </button>
      ) : (
        <span
          className="w-6 h-6 flex items-center justify-center rounded-full"
          style={{ background: 'linear-gradient(180deg, #fec733, #253926)' }}
        >
          <Icons.piggy className="w-4 h-4 text-white" />
        </span>
      )}
      <span>{title}</span>
    </div>
  );
};

const DepositPage = () => (
  <div className="mt-1  md:mx-2 mb-6 font-sans text-sm">
    <div className="bg-white dark:bg-darkPanelBg" style={{ boxShadow: '0 0 1rem #0000001a' }}>
      <DepositHeader />
      <DepositMethodSection />
      <DepositHistorySection />
    </div>
  </div>
);

export default DepositPage;
