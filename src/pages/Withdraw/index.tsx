import React from 'react';
import WithdrawAccountsSection from './components/WithdrawAccountsSection';
import WithdrawHistorySection from './components/WithdrawHistorySection';
import WithdrawRules from './components/WithdrawRules';

const WithdrawPage = () => (
  <div className="mt-1  md:mx-2 mb-6 font-sans text-sm">
    <div className="bg-white dark:bg-darkPanelBg" style={{ boxShadow: '0 0 1rem #0000001a' }}>
      <WithdrawAccountsSection />
      <WithdrawRules />
      <WithdrawHistorySection />
    </div>
  </div>
);

export default WithdrawPage;
