import SecondaryButton from '@/components/common/SecondaryButton';
import { useState } from 'react';
import UpiForm from './UpiForm';
import AccountForm from './AccountForm';
import CryptoAccountForm from './CryptoAccountForm';

const AddAccount = ({ onClose }: { onClose: () => void }) => {
  const [activeTab, setActiveTab] = useState<'account' | 'upi' | 'crypto'>('account');

  return (
    <div className="text-black dark:text-white">
      {/* Tabs */}
      <div className="flex gap-3 mb-5">
        <SecondaryButton
          label="Account"
          isActive={activeTab === 'account'}
          onClick={() => setActiveTab('account')}
        />
        <SecondaryButton
          label="UPI"
          isActive={activeTab === 'upi'}
          onClick={() => setActiveTab('upi')}
        />
        <SecondaryButton
          label="Crypto"
          isActive={activeTab === 'crypto'}
          onClick={() => setActiveTab('crypto')}
        />
      </div>

      {/* Form */}
      {activeTab === 'account' && <AccountForm onClose={onClose} />}
      {activeTab === 'upi' && <UpiForm onClose={onClose} />}
      {activeTab === 'crypto' && <CryptoAccountForm onClose={onClose} />}
    </div>
  );
};

export default AddAccount;
