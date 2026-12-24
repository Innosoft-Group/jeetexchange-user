import AmountInput from './AmountInput';
import {
  useDeleteAccountMutation,
  useDepositWithdrawRequestMutation,
} from '@/store/api/accountApi';
import { BankAccount, UpiAccount } from '@/types/account';
import { Icons } from '@/utils/Icons';
import { createWithdrawAmountSchema, WithdrawAmountFormValues } from '@/utils/validations';
import { zodResolver } from '@hookform/resolvers/zod';

import { useForm, FormProvider } from 'react-hook-form';
import { useSelector } from 'react-redux';
import { RootState } from '@/store';
import { toast } from 'react-toastify';

type AccountCardProps = {
  type: 'bank' | 'upi';
  data: BankAccount | UpiAccount;
};

const AccountCard = ({ type, data }: AccountCardProps) => {
  const bankData = type === 'bank' ? (data as BankAccount) : null;
  const upiData = type === 'upi' ? (data as UpiAccount) : null;
  const [deleteAccount, { isLoading: isDeleting }] = useDeleteAccountMutation();
  const [withdrawRequest, { isLoading: isSubmitting }] = useDepositWithdrawRequestMutation();
  const { mainBalance, lockedAmount, exposure } = useSelector((s: RootState) => s.wallet);
  const withdrawableBalance = mainBalance - lockedAmount + exposure;
  const min = 100;
  const max = withdrawableBalance;

  const methods = useForm<WithdrawAmountFormValues>({
    resolver: zodResolver(createWithdrawAmountSchema(min, max)),
    defaultValues: { amount: '' },
  });
  const { control, handleSubmit, reset } = methods;

  const onWithdrawSubmit = (data: WithdrawAmountFormValues) => {
    const amount = Number(data.amount);

    withdrawRequest({
      type: 'Debit',
      amount,
      method: type,
      ...(bankData ? { bankId: Number(bankData.id) } : {}),
      ...(upiData ? { UPI: Number(upiData.id) } : {}),
    })
      .unwrap()
      .then((response) => {
        toast.success(response?.message || 'Withdraw request submitted successfully');
        reset();
      })
      .catch((error: any) => {
        toast.error(error?.data?.message || 'Failed to submit withdraw request');
      });
  };

  const handleDelete = async () => {
    try {
      await deleteAccount({
        id: data.id,
        type,
      }).unwrap();

      toast.success('Account deleted successfully');
    } catch (error: any) {
      toast.error(error?.data?.message || 'Failed to delete account');
    }
  };

  return (
    <div className="bg-white dark:bg-darkPanelBg p-2 md:p-3 rounded-2xl w-full text-black dark:text-white font-sans border border-[#fec733] dark:border-[#808080] flex flex-col">
      {/* Header */}
      <div className="shrink-0 flex justify-between items-center border-b border-[#fec733] dark:border-[#808080] pb-2">
        <h2 className="text-base sm:text-lg md:text-[20px] font-medium tracking-wide">
          {type === 'bank' ? 'Account' : 'UPI'}
        </h2>
        <button onClick={handleDelete} disabled={isDeleting}>
          <Icons.delete className="h-4 w-4 text-[#FF0000]" />
        </button>
      </div>
      {/* Account Info Grid */}
      <div className="flex-1 flex flex-col justify-between">
        <div className="mt-2 md:mt-3 bg-[#f5f5f5] dark:bg-transparent p-2 md:p-3 rounded-xl border border-[#e0e0e0] dark:border-[#808080]">
          {type === 'bank' ? (
            <div className="grid grid-cols-2 gap-y-3 md:gap-y-4 gap-x-2">
              <div className="space-y-1">
                <label className="text-[12px] sm:text-sm font-medium text-gray-700 dark:text-slate-200">Bank Name</label>
                <div className="bg-[#D9D9D9] text-black text-[12px] sm:text-sm px-2 md:px-3 h-[38px] sm:h-[44px] flex items-center rounded-lg border border-[#fec733] dark:border-[#808080] truncate">
                  {bankData?.bankName}
                </div>
              </div>
              <div className="space-y-1">
                <label className="text-[12px] sm:text-sm font-medium text-gray-700 dark:text-slate-200">Name</label>
                <div className="bg-[#D9D9D9] text-black text-[12px] sm:text-sm px-2 md:px-3 h-[38px] sm:h-[44px] flex items-center rounded-lg border border-[#fec733] dark:border-[#808080] truncate">
                  {bankData?.accountHolder}
                </div>
              </div>
              <div className="space-y-1">
                <label className="text-[12px] sm:text-sm font-medium text-gray-700 dark:text-slate-200">A/C No</label>
                <div className="bg-[#D9D9D9] text-black text-[12px] sm:text-sm px-2 md:px-3 h-[38px] sm:h-[44px] flex items-center rounded-lg border border-[#fec733] dark:border-[#808080] truncate">
                  {bankData?.accountNumber}
                </div>
              </div>
              <div className="space-y-1">
                <label className="text-[12px] sm:text-sm font-medium text-gray-700 dark:text-slate-200">IFSC Code</label>
                <div className="bg-[#D9D9D9] text-black text-[12px] sm:text-sm px-2 md:px-3 h-[38px] sm:h-[44px] flex items-center rounded-lg border border-[#fec733] dark:border-[#808080] truncate">
                  {bankData?.ifsc}
                </div>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-y-3 md:gap-y-4">
              <div className="space-y-1">
                <label className="text-[12px] sm:text-sm font-medium text-gray-700 dark:text-slate-200">Name</label>
                <div className="bg-[#D9D9D9] text-black text-[12px] sm:text-sm px-2 md:px-3 h-[38px] sm:h-[44px] flex items-center rounded-lg border border-[#fec733] dark:border-[#808080] truncate">
                  {upiData?.name}
                </div>
              </div>
              <div className="space-y-1">
                <label className="text-[12px] sm:text-sm font-medium text-gray-700 dark:text-slate-200">UPI ID</label>
                <div className="bg-[#D9D9D9] text-black text-[12px] sm:text-sm px-2 md:px-3 h-[38px] sm:h-[44px] flex items-center rounded-lg border border-[#fec733] dark:border-[#808080] truncate">
                  {upiData?.upiId}
                </div>
              </div>
              <div className="space-y-1">
                <label className="text-[12px] sm:text-sm font-medium text-gray-700 dark:text-slate-200">Phone Number</label>
                <div className="bg-[#D9D9D9] text-black text-[12px] sm:text-sm px-2 md:px-3 h-[38px] sm:h-[44px] flex items-center rounded-lg border border-[#fec733] dark:border-[#808080] truncate">
                  {upiData?.number || '-'}
                </div>
              </div>
            </div>
          )}
        </div>

        <FormProvider {...methods}>
          <form onSubmit={handleSubmit(onWithdrawSubmit)} className="space-y-3 mt-3">
            <AmountInput<WithdrawAmountFormValues>
              name="amount"
              control={control}
              min={min}
              max={max}
              label="Enter Amount"
              placeholder="Enter Amount"
              icon="/images/wallet-bank/rupee.png"
            />

            <button
              type="submit"
              disabled={isSubmitting || max < min}
              className="rounded-full w-full h-[38px] sm:h-[42px] text-white text-[12px] sm:text-sm font-semibold disabled:opacity-50"
              style={{
                background: 'linear-gradient(180deg, #fec733, #253926)',
                border: '1px solid #fec733',
              }}
            >
              {isSubmitting ? 'Processing...' : 'Withdraw'}
            </button>
          </form>
        </FormProvider>
      </div>
    </div>
  );
};

export default AccountCard;
