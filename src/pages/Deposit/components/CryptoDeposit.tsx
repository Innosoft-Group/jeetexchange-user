import { showToastMessage } from '@/helpers';
import { isBlank } from '@/lib/utils';
import { useEffect, useState } from 'react';
import CryptoRateDisplay from './CryptoRateDisplay';
import { Icons } from '@/utils/Icons';
import { formatNumber } from '@/utils';
import { useCreateCryptoDepositWithdrawRequestMutation } from '@/store/api/depositApi';
import { DepositFormType } from '@/utils/validations';
import EmptyState from './EmptyState';
import Form from './Form';
import DepositRules from './DepositRules';
import { DepositCryptoAccount } from '@/types/account';

const CryptoDeposit = ({ cryptoWallet }: { cryptoWallet: DepositCryptoAccount[] }) => {
  const [selectedWallet, setSelectedWallet] = useState<DepositCryptoAccount | undefined>(undefined);
  const [createCryptoRequest, { isLoading }] = useCreateCryptoDepositWithdrawRequestMutation();
  const [triggerReset, setTriggerReset] = useState(0);

  useEffect(() => {
    if (cryptoWallet?.length && !selectedWallet) {
      setSelectedWallet(cryptoWallet[0]);
    }
  }, [cryptoWallet, selectedWallet]);

  const { walletAddress, id, chain, network } = selectedWallet || {};
  const onSubmit = async (data: DepositFormType) => {
    const amount = ('crypto' in data && data.crypto) || 0;
    try {
      const res = await createCryptoRequest({
        type: 'Credit',
        amount,
        cryptoId: Number(id),
        image: data.paymentProof,
        transactionCode: data.utr,
      }).unwrap();

      showToastMessage('success', res?.message || 'Crypto request submitted successfully');
      setTriggerReset((prev) => prev + 1);
    } catch (err: any) {
      showToastMessage('error', err?.data?.message || 'Request failed');
    }
  };
  const isEmpty = isBlank(selectedWallet);

  return (
    <div className="grid lg:grid-cols-2 gap-4 p-2 md:p-3">
      <div>
        <DepositRules />
        <div className="p-2">
          <span className="font-semibold mb-2 inline-flex items-center gap-2 text-black dark:text-white">
            <Icons.wallet className="size-6" /> Crypto
          </span>
          <div className="w-full">
            <select
              value={selectedWallet?.id ?? ''}
              onChange={(e) => {
                const wallet = cryptoWallet.find((w) => w.id === e.target.value);
                setSelectedWallet(wallet);
              }}
              className="w-full rounded-lg border border-[#fec733] dark:border-[#808080] bg-white dark:bg-transparent px-4 py-3 text-sm text-black dark:text-white outline-none transition"
            >
              <option className="dark:text-black" value="" disabled>
                Select Network
              </option>
              {cryptoWallet.map((wallet) => (
                <option className="dark:text-black" key={wallet.id} value={wallet.id}>
                  {wallet.network?.paymentOptions?.[0]?.displayName ?? wallet.network?.name}
                </option>
              ))}
            </select>
          </div>
        </div>
        {isEmpty ? (
          <div className="p-3 xs:p-6">
            <EmptyState />
          </div>
        ) : (
          <div className="rounded-[20px] bg-white dark:bg-darkPanelBg border border-[#fec733] dark:border-[#808080]">
            <CryptoRateDisplay
              qr={selectedWallet?.qrImage ?? ''}
              walletAddress={walletAddress ?? ''}
              cryptoValue={1}
              fiatValue={Number(network?.paymentOptions?.[0]?.usdRate)}
              chain={chain ?? ''}
              min={`${formatNumber(selectedWallet?.minDepositAmount)} INR`}
              max={`${formatNumber(selectedWallet?.maxDepositAmount)} INR`}
            />
          </div>
        )}
      </div>

      <Form
        loader={isLoading}
        min={selectedWallet?.minDepositAmount || 0}
        max={selectedWallet?.maxDepositAmount || 0}
        type={'crypto'}
        conversionRate={network?.paymentOptions?.[0]?.usdRate}
        onSubmit={onSubmit}
        disabled={isEmpty}
        triggerReset={triggerReset}
        network={network}
      />
    </div>
  );
};

export default CryptoDeposit;
