import { useForm, FormProvider } from 'react-hook-form';
import z from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { useClipboard } from '@/hooks';
import { useCreateCryptoDepositWithdrawRequestMutation } from '@/store/api/depositApi';
import { showToastMessage } from '@/helpers';
import { Icons } from '@/utils/Icons';
import CryptoRateConvertor from '@/pages/Deposit/components/CryptoRateConvertor';
import { Loader2 } from 'lucide-react';
import { useDeleteCryptoAccountMutation } from '@/store/api/withdrawApi';
import AmountInput from './components/AmountInput';
import { createWithdrawAmountSchema } from '@/utils/validations';

interface CryptoWithdrawFormProps {
  walletAddress: string;
  className?: string;
  id: string;
  min?: number;
  max?: number;
  conversionRate: number;
  qrImage?: string;
  cryptoLabel?: string;
}

interface CryptoWithdrawType {
  crypto: number;
  fiat: number;
  amount: string;
}

export const getCryptoAmountSchema = (min: number, max: number) =>
  createWithdrawAmountSchema(min, max).extend({
    crypto: z.coerce.number(),
    fiat: z.coerce.number(),
  });

export default function CryptoWithdrawForm({
  walletAddress,
  className = '',
  id,
  min = 100,
  max = 10000,
  conversionRate,
  cryptoLabel,
  qrImage,
}: CryptoWithdrawFormProps) {
  const methods = useForm<CryptoWithdrawType>({
    resolver: zodResolver(getCryptoAmountSchema(min, max)),
    defaultValues: {
      crypto: 1,
      fiat: conversionRate,
      amount: '',
    },
  });
  const { control, handleSubmit, setValue, trigger, getValues, reset } = methods;
  const { copy } = useClipboard();
  const [deleteCryptoAccount, { isLoading }] = useDeleteCryptoAccountMutation();
  const [createCryptoRequest, { isLoading: withdrawLoading }] =
    useCreateCryptoDepositWithdrawRequestMutation();

  const handleDelete = async (id: string) => {
    const toastId = { id: 'delete-crypto' };
    try {
      const res = await deleteCryptoAccount(id).unwrap();
      showToastMessage('success', res?.message || 'Wallet deleted successfully');
    } catch (error: any) {
      showToastMessage('error', error?.data?.message || 'Failed to delete wallet');
      console.error('Delete Crypto Wallet Error:', error);
    }
  };

  const onSubmit = async (data: CryptoWithdrawType) => {
    try {
      const res = await createCryptoRequest({
        type: 'Debit',
        amount: Number(data.amount),
        cryptoId: Number(id),
      }).unwrap();
      showToastMessage('success', res?.message || 'Crypto request submitted successfully');
    } catch (err: any) {
      showToastMessage('error', err?.data?.message || 'Request failed');
    } finally {
      reset();
    }
  };

  return (
    <FormProvider {...methods}>
      <form
        onSubmit={handleSubmit(onSubmit)}
        className={`bg-white dark:bg-darkPanelBg p-2 md:p-3 rounded-2xl w-full text-black dark:text-white font-sans border border-[#fec733] dark:border-[#808080] flex flex-col ${className}`}
      >
        {/* Header */}
        <div className="shrink-0 flex justify-between items-center border-b border-[#fec733] dark:border-[#808080] pb-2">
          <h2 className="text-base sm:text-lg md:text-[20px] font-medium tracking-wide">Crypto</h2>
          <button type="button" onClick={() => handleDelete(id)} disabled={isLoading}>
            <Icons.delete className="h-4 w-4 text-[#FF0000]" />
          </button>
        </div>

        <div className="flex-1 flex flex-col justify-between">
          <div className="mt-2 md:mt-3 bg-[#f5f5f5] dark:bg-transparent p-2 md:p-3 rounded-xl border border-[#e0e0e0] dark:border-[#808080] space-y-4">
            {qrImage && (
              <div className="w-[120px] h-[120px] sm:w-[160px] sm:h-[160px] mx-auto rounded">
                <img
                  src={qrImage}
                  alt=""
                  className="w-full h-full transition-transform duration-300 ease-out hover:scale-125 cursor-zoom-in"
                />
              </div>
            )}

            {/* WALLET ADDRESS */}
            <div className="space-y-1">
              <label className="text-[12px] sm:text-sm font-medium text-gray-700 dark:text-slate-200">
                Wallet Address
              </label>
              <div
                title={walletAddress}
                className="bg-[#D9D9D9] text-black text-[12px] sm:text-sm px-2 md:px-3 h-[38px] sm:h-[44px] flex items-center gap-x-3 rounded-lg border border-[#fec733] dark:border-[#808080]"
              >
                <div className="flex-1 truncate">{walletAddress}</div>
                <button
                  type="button"
                  onClick={async () => {
                    const success = await copy(walletAddress);
                    if (success) {
                      showToastMessage('success', 'Copied to clipboard!');
                    }
                  }}
                  className="hover:opacity-70 hover:scale-110 transition-all duration-150"
                >
                  <Icons.copy className="h-4 w-4 shrink-0" />
                </button>
              </div>
            </div>

            {/* CURRENT CONVERSION RATE */}
            <div className="space-y-1">
              <label className="text-[12px] sm:text-sm font-medium text-gray-700 dark:text-slate-200">
                Current conversion rate
              </label>
              <CryptoRateConvertor
                control={control}
                cryptoName="crypto"
                fiatName="fiat"
                cryptoIcon={
                  cryptoLabel === 'USDT (BEP20)'
                    ? '/images/wallet-bank/bnb.png'
                    : '/images/wallet-bank/tron.png'
                }
                fiatIcon="/images/wallet-bank/rupee.png"
                cryptoLabel={cryptoLabel}
                fiatLabel="INR"
                min={min}
                max={max}
                conversionRate={conversionRate}
                getValues={getValues}
                setValue={setValue}
                trigger={trigger}
                swap={() => {
                  const c = getValues('crypto');
                  const f = getValues('fiat');
                  setValue('crypto', f);
                  setValue('fiat', c);
                }}
              />
            </div>
          </div>

          <div className="space-y-3 mt-3">
            {/* AMOUNT FIELD */}
            <AmountInput<CryptoWithdrawType>
              name="amount"
              control={control}
              min={min}
              max={max}
              label="Amount"
              placeholder="Enter Amount"
              icon={'/images/wallet-bank/usdt.png'}
            />

            {/* SUBMIT BUTTON */}
            <button
              type="submit"
              disabled={isLoading || withdrawLoading || max < min}
              className="rounded-full w-full h-[38px] sm:h-[42px] text-white text-[12px] sm:text-sm font-semibold disabled:opacity-50 flex justify-center items-center"
              style={{
                background: 'linear-gradient(180deg, #fec733, #253926)',
                border: '1px solid #fec733',
              }}
            >
              {withdrawLoading ? <Loader2 className="h-4 w-4 animate-spin" /> : 'Withdraw'}
            </button>
          </div>
        </div>
      </form>
    </FormProvider>
  );
}
