import { useEffect, useMemo, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import BankDetailsCard from './BankDetailsCard';
import DepositForm from './DepositForm';
import DepositRules from './DepositRules';
import UpiDetailsCard from './UpiDetailsCard';
import { BsQrCodeScan } from 'react-icons/bs';
import { DepositBankAccount, DepositCryptoAccount, DepositUpiAccount } from '@/types/account';
import { Icons } from '@/utils/Icons';
import { toast } from 'react-toastify';
import {
  useDepositWithdrawRequestMutation,
  useGetDepositAccountsQuery,
  useUploadFileMutation,
} from '@/store/api/accountApi';
import { DepositFormValues } from '@/utils/validations';
import CryptoDeposit from './CryptoDeposit';
import { CryptoWallet } from '@/types/deposit';

type DepositMethod = 'upi' | 'bank' | 'crypto';
type DepositMethodOrNull = DepositMethod | null;

const getDepositMethod = (value: string | null): DepositMethodOrNull => {
  if (value === 'upi' || value === 'bank' || value === 'crypto') return value;
  return null;
};

const MethodTab = ({
  label,
  icon,
  active,
  onClick,
}: {
  label: string;
  icon: string;
  active: boolean;
  onClick: () => void;
}) => (
  <button
    type="button"
    onClick={onClick}
    className={`px-4 py-2 w-[90px] md:w-[130px] rounded-lg text-sm border transition flex flex-col items-center gap-2 text-black dark:text-white ${
      active
        ? 'border-[#fec733]'
        : 'bg-white dark:bg-transparent border-[#d9d9d9] dark:border-[#808080]'
    }`}
    style={active ? { background: 'linear-gradient(#fec733, #fbac40)', color: '#000' } : {}}
  >
    <img src={icon} alt={label} className="w-6 h-6" />
    <span>{label}</span>
  </button>
);

const DepositMethodSelector = ({
  upiAccounts,
  bankAccounts,
  cryptoAccounts,
  onSelectUpi,
  onSelectBank,
  onSelectCrypto,
}: {
  upiAccounts: DepositUpiAccount[];
  bankAccounts: DepositBankAccount[];
  cryptoAccounts: DepositCryptoAccount[];
  onSelectUpi: (upiId: string) => void;
  onSelectBank: (bankId: string) => void;
  onSelectCrypto: (cryptoId: string) => void;
}) => (
  <div className="grid lg:grid-cols-3 gap-4 p-2 md:p-3">
    <div className="border border-[#fec733] dark:border-[#808080] rounded-[20px] p-4 bg-white dark:bg-transparent">
      <div className="flex items-center gap-2 mb-2">
        <Icons.wallet
          className="w-8 h-8 text-white p-[5px] rounded-[5px]"
          style={{ background: 'linear-gradient(180deg, #fec733, #253926)' }}
        />
        <span className="font-semibold text-black dark:text-white">UPI</span>
      </div>
      <p className="text-xs text-gray-500 dark:text-gray-400 mb-3">
        Fast and convenient digital wallet transfer
      </p>
      <div className="inline-flex gap-3 w-full  px-4 rounded-full p-2 bg-[#f5f5f5] dark:bg-[#0a0a1a]">
        {upiAccounts.length > 0 ? (
          <button
            type="button"
            onClick={() => {
              onSelectUpi('');
            }}
            className="rounded-[20px] overflow-hidden p-2"
            style={{ background: 'linear-gradient(180deg, #fec733, #253926)' }}
          >
            <img src={'/images/deposit/upi-2.png'} className="h-[20px]" />
          </button>
        ) : (
          <span className="text-sm text-gray-800">No UPI account available</span>
        )}
      </div>
    </div>

    <div className="border border-[#fec733] dark:border-[#808080] rounded-[20px] p-4 bg-white dark:bg-transparent">
      <div className="flex items-center gap-2 mb-2">
        <Icons.bank
          className="w-8 h-8 text-white p-[5px] rounded-[5px]"
          style={{ background: 'linear-gradient(180deg, #fec733, #253926)' }}
        />
        <span className="font-semibold text-black dark:text-white">Local Bank</span>
      </div>
      <p className="text-xs text-gray-500 dark:text-gray-400 mb-3">
        Direct bank transfer to your account
      </p>
      <div className="inline-flex gap-3 w-full  px-4 rounded-full p-2 bg-[#f5f5f5] dark:bg-[#0a0a1a]">
        {bankAccounts.length > 0 ? (
          <button
            type="button"
            onClick={() => {
              const firstBank = bankAccounts[0];
              if (!firstBank) {
                toast.error('No bank account available');
                return;
              }
              onSelectBank(firstBank.id);
            }}
          >
            <img
              src="/images/deposit/bank.png"
              alt="Bank Transfer"
              className="w-8 h-8 md:w-10 md:h-10"
            />
          </button>
        ) : (
          <span className="text-sm text-gray-800">No Bank account available</span>
        )}
      </div>
    </div>
    <div className="border border-[#fec733] dark:border-[#808080] rounded-[20px] p-4 bg-white dark:bg-transparent">
      <div className="flex items-center gap-2 mb-2">
        <Icons.crypto
          className="w-8 h-8 text-white p-[5px] rounded-[5px]"
          style={{ background: 'linear-gradient(180deg, #fec733, #253926)' }}
        />
        <span className="font-semibold text-black dark:text-white">Crypto</span>
      </div>
      <p className="text-xs text-gray-500 dark:text-gray-400 mb-3">
        Deposit securely using your crypto wallet
      </p>
      <div className="inline-flex gap-3 w-full  px-4 rounded-full p-2 bg-[#f5f5f5] dark:bg-[#0a0a1a]">
        {cryptoAccounts.length > 0 ? (
          <button
            type="button"
            onClick={() => {
              onSelectCrypto('');
            }}
          >
            <img src={'/images/wallet-bank/cryptoIcon.webp'} className="h-[36px]" />
          </button>
        ) : (
          <span className="text-sm text-gray-400">No crypto account available</span>
        )}
      </div>
    </div>
  </div>
);

const DepositMethodSection = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [activeUpiId, setActiveUpiId] = useState<string | null>(null);
  const [activeBankId, setActiveBankId] = useState<string | null>(null);
  const [activeCryptoId, setActiveCryptoId] = useState<string | null>(null);
  const [resetTrigger, setResetTrigger] = useState(0);
  const method = getDepositMethod(searchParams.get('type'));

  const { data: depositAccounts } = useGetDepositAccountsQuery();
  const [uploadFile, { isLoading: isUploading }] = useUploadFileMutation();
  const [depositWithdrawRequest, { isLoading: isSubmitting }] = useDepositWithdrawRequestMutation();

  const bankAccounts = depositAccounts?.Bank ?? [];
  const upiAccounts = depositAccounts?.Upi ?? [];
  const cryptoAccounts = depositAccounts?.Crypto ?? [];

  useEffect(() => {
    const firstBank = bankAccounts[0];
    if (!activeBankId && firstBank) {
      setActiveBankId(firstBank.id);
    }
  }, [activeBankId, bankAccounts]);

  const activeBank = useMemo(
    () => bankAccounts.find((bank) => bank.id === activeBankId) ?? bankAccounts[0],
    [activeBankId, bankAccounts]
  );
  const activeUpi = useMemo(
    () => upiAccounts.find((upi) => upi.id === activeUpiId) ?? null,
    [activeUpiId, upiAccounts]
  );
  const activeCrypto = useMemo(
    () => cryptoAccounts.find((crypto) => crypto.id === activeCryptoId) ?? null,
    [activeCryptoId, cryptoAccounts]
  );
  const activeUpiSelectValue = activeUpi?.id ?? '';

  const navigateToMethod = (nextMethod: DepositMethod) => {
    navigate(`/deposit?type=${nextMethod}`);
  };

  const handleSelectUpi = (upiId: string) => {
    setActiveUpiId(upiId);
    navigateToMethod('upi');
  };

  const handleSelectBank = (bankId: string) => {
    setActiveBankId(bankId);
    navigateToMethod('bank');
  };
  const handleSelectCrypto = (cryptoId: string) => {
    setActiveCryptoId(cryptoId);
    navigateToMethod('crypto');
  };
  const handleDepositSubmit = async (data: DepositFormValues) => {
    if (!method) {
      toast.error('Please select a payment method first');
      return;
    }

    if (method === 'bank' && !activeBank) {
      toast.error('Select Bank account');
      return;
    }

    if (method === 'upi' && !activeUpi) {
      toast.error('Select UPI account');
      return;
    }

    const minAmount =
      method === 'bank'
        ? Number(activeBank?.minDepositAmount ?? 0)
        : Number(activeUpi?.minAmount ?? 0);
    const maxAmount =
      method === 'bank'
        ? Number(activeBank?.maxDepositAmount ?? 0)
        : Number(activeUpi?.maxAmount ?? 0);

    if (Number.isFinite(minAmount) && Number.isFinite(maxAmount)) {
      if (data.amount < minAmount || data.amount > maxAmount) {
        toast.error(`Amount must be between ${minAmount} and ${maxAmount}`);
        return;
      }
    }

    try {
      const uploadResponse = await uploadFile(data.proof).unwrap();

      await depositWithdrawRequest({
        type: 'Credit',
        amount: data.amount,
        UTR: data.txnRef,
        image: uploadResponse.url,
        method,
        ...(method === 'bank' ? { bankId: Number(activeBank?.id) } : {}),
        ...(method === 'upi' ? { UPI: Number(activeUpi?.id) } : {}),
        ...(method === 'crypto' ? { Crypto: Number(activeCrypto?.id) } : {}),
      }).unwrap();

      toast.success('Deposit request submitted successfully');
      setResetTrigger((prev) => prev + 1);
    } catch (error: any) {
      toast.error(error?.data?.message || 'Failed to submit deposit request');
    }
  };
  if (!method) {
    return (
      <DepositMethodSelector
        upiAccounts={upiAccounts}
        bankAccounts={bankAccounts}
        cryptoAccounts={cryptoAccounts}
        onSelectUpi={handleSelectUpi}
        onSelectBank={handleSelectBank}
        onSelectCrypto={handleSelectCrypto}
      />
    );
  }

  if (method === 'upi') {
    return (
      <div className="grid lg:grid-cols-2 gap-4 p-2 md:p-3">
        <div>
          <DepositRules />
          <div className="p-2">
            <span className="font-semibold mb-2 inline-flex gap-2 text-black dark:text-white">
              <BsQrCodeScan className="size-6" /> UPI
            </span>
            <div className="w-full">
              <select
                value={activeUpiSelectValue}
                onChange={(e) => handleSelectUpi(e.target.value)}
                className="w-full rounded-lg border border-[#fec733] dark:border-[#808080] bg-white dark:bg-transparent px-4 py-3 text-sm text-black dark:text-white outline-none transition"
              >
                <option className="dark:text-black" value="" disabled>
                  Select UPI Id
                </option>
                {upiAccounts.map((upi) => (
                  <option className="dark:text-black" key={upi.id} value={upi.id}>
                    {upi.upiId}
                  </option>
                ))}
              </select>
            </div>
          </div>
          {activeUpi ? (
            <UpiDetailsCard
              qrImage={activeUpi.qrCode}
              name={activeUpi.name || '-'}
              upi={activeUpi.upiId}
              phone={activeUpi.number || '-'}
              minDepositAmount={activeUpi.minAmount}
              maxDepositAmount={activeUpi.maxAmount}
            />
          ) : (
            <div className="mt-3 p-3 rounded-md bg-yellow-500/10 border border-yellow-500/30 text-yellow-600 dark:text-yellow-400 text-sm">
              ⚠️ Please select a UPI Id to continue
            </div>
          )}
        </div>
        <DepositForm
          onSubmit={handleDepositSubmit}
          isSubmitting={isSubmitting || isUploading}
          triggerReset={resetTrigger}
        />
      </div>
    );
  }

  if (method === 'bank' && activeBank) {
    return (
      <div className="grid lg:grid-cols-2 gap-4 p-2 md:p-3">
        <div>
          <DepositRules />
          <div className="p-2">
            <span className="font-semibold block mb-2 text-black dark:text-white">Local Bank</span>
            <div className="flex flex-wrap gap-3">
              {bankAccounts.map((bank) => (
                <MethodTab
                  key={bank.id}
                  label={bank.bankName}
                  icon="/images/deposit/bank.png"
                  active={activeBankId === bank.id}
                  onClick={() => handleSelectBank(bank.id)}
                />
              ))}
            </div>
          </div>
          <BankDetailsCard
            bankName={activeBank.bankName}
            accountHolder={activeBank.accountHolder}
            accountNumber={activeBank.accountNumber}
            ifsc={activeBank.ifsc}
            type={activeBank.accountType}
            minDepositAmount={activeBank.minDepositAmount}
            maxDepositAmount={activeBank.maxDepositAmount}
          />
        </div>
        <DepositForm
          onSubmit={handleDepositSubmit}
          isSubmitting={isSubmitting || isUploading}
          triggerReset={resetTrigger}
        />
      </div>
    );
  }
  if (method === 'crypto') {
    return (
      <CryptoDeposit
        cryptoWallet={cryptoAccounts || ([] as DepositCryptoAccount[])}
        // paymentConfig={depositConfig?.Crypto ?? {}}
      />
    );
  }
  return null;
};

export default DepositMethodSection;
