import React, { useState } from 'react';
import { Button } from '@/components/ui/button';

import AddAccount from './AddAccount';
import AccountCard from './AccountCard';
import CryptoAccountList from '../CryptoAccountList';
import { Icons } from '@/utils/Icons';
import { useGetBankAccountQuery, useGetUpiAccountQuery } from '@/store/api/accountApi';
import AddAccountModal from '@/components/modals/AddAccountModal';

const WithdrawAccountsSection = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { data: bankAccounts, isLoading: isBankLoading } = useGetBankAccountQuery();
  const { data: upiAccounts, isLoading: isUpiLoading } = useGetUpiAccountQuery();

  return (
    <>
      <div className="flex items-center gap-2 sm:gap-3 px-2 pt-2">
        <div
          className="flex-1 h-[28px] sm:h-[32px] flex items-center gap-2 px-2 text-black font-semibold text-[12px] sm:text-sm"
          style={{ background: 'linear-gradient(#fec733, #fbac40)' }}
        >
          <span
            className="w-5 h-5 sm:w-6 sm:h-6 flex items-center justify-center rounded-full shrink-0"
            style={{ background: 'linear-gradient(180deg, #fec733, #253926)' }}
          >
            <Icons.piggy className="w-3 h-3 sm:w-4 sm:h-4 text-white" />
          </span>
          <span>Withdraw</span>
        </div>
        <Button
          onClick={() => setIsOpen(true)}
          className="shrink-0 !rounded-full text-white !h-8 sm:!h-9 !px-3 sm:!px-4 !text-[12px] sm:!text-sm"
          style={{
            background: 'linear-gradient(180deg, #fec733, #253926)',
            border: '1px solid #fec733',
          }}
        >
          <Icons.plus className="text-white" /> Add Account
        </Button>
      </div>

      <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-3 md:gap-4 p-2 md:p-3 text-black dark:text-white">
        {isBankLoading || isUpiLoading ? (
          <div className="text-[12px] sm:text-sm text-gray-400">Loading accounts...</div>
        ) : (
          <>
            {(bankAccounts?.banks ?? []).map((account) => (
              <AccountCard key={`bank-${account.id}`} type="bank" data={account} />
            ))}
            {(upiAccounts?.upi ?? []).map((account) => (
              <AccountCard key={`upi-${account.id}`} type="upi" data={account} />
            ))}
          </>
        )}
      </div>

      <CryptoAccountList />

      <AddAccountModal isOpen={isOpen} onClose={() => setIsOpen(false)}>
        <AddAccount onClose={() => setIsOpen(false)} />
      </AddAccountModal>
    </>
  );
};

export default WithdrawAccountsSection;
