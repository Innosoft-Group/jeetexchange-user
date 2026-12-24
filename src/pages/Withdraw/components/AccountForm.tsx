import CustomInputTwo from '@/components/common/CustomInputTwo';
import FormSelect from '@/components/common/FormSelect';
import { Button } from '@/components/ui/button';
import { useAddBankAccountMutation } from '@/store/api/accountApi';
import { AccountFormValues, accountSchema } from '@/utils/validations';
import { zodResolver } from '@hookform/resolvers/zod';
import React from 'react';
import { SubmitHandler, useForm } from 'react-hook-form';
import { toast } from 'react-toastify';

const AccountForm = ({ onClose }: { onClose: () => void }) => {
  const [addBankAccount, { isLoading }] = useAddBankAccountMutation();
  const {
    control,
    handleSubmit,
    formState: { isSubmitting },
  } = useForm<AccountFormValues>({
    resolver: zodResolver(accountSchema),
    defaultValues: {
      accountType: undefined,
      bankName: '',
      accountHolderName: '',
      accountNumber: '',
      ifsc: '',
    },
  });

  const onSubmit: SubmitHandler<AccountFormValues> = async (data) => {
    try {
      await addBankAccount({
        accountNumber: data.accountNumber,
        ifsc: data.ifsc,
        accountHolder: data.accountHolderName,
        accountType: data.accountType === 'savings' ? 'Savings' : 'Current',
        bankName: data.bankName,
        selectType: 'Account1',
      }).unwrap();

      toast.success('Bank account added successfully');
      onClose();
    } catch (error: any) {
      toast.error(error?.data?.message || 'Failed to add bank account');
    }
  };

  const inputClassName =
    ' text-black text-[12px] sm:text-sm h-[38px] rounded-lg border-[#fec733] dark:border-[#808080]';
  const labelClassName = 'text-[12px] sm:text-sm font-medium text-gray-700 dark:text-slate-200';

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-3">
      <FormSelect
        name="accountType"
        control={control}
        label="Account Type"
        required
        options={[
          { label: 'Savings', value: 'savings' },
          { label: 'Current', value: 'current' },
        ]}
      />
      <CustomInputTwo
        name={'bankName'}
        control={control}
        label={'Bank Name'}
        required
        placeholder={'Bank Name'}
        labelClassName={labelClassName}
        inputClassName={inputClassName}
        inputRules={{ maxLength: 50 }}
      />
      <CustomInputTwo
        name={'accountHolderName'}
        control={control}
        label={'Account Holder Name'}
        required
        placeholder={'Account Holder Name'}
        labelClassName={labelClassName}
        inputClassName={inputClassName}
        inputRules={{ maxLength: 50 }}
      />
      <CustomInputTwo
        name={'accountNumber'}
        control={control}
        label={'Account Number'}
        required
        placeholder={'Account Number'}
        labelClassName={labelClassName}
        inputClassName={inputClassName}
        inputRules={{ onlyNumber: true, maxLength: 18 }}
      />
      <CustomInputTwo
        name={'ifsc'}
        control={control}
        label={'IFSC'}
        required
        placeholder={'IFSC'}
        labelClassName={labelClassName}
        inputClassName={inputClassName}
        inputRules={{ maxLength: 11 }}
        onInput={(e: any) => {
          e.currentTarget.value = e.currentTarget.value.toUpperCase();
        }}
      />
      <div className="flex justify-end gap-3 pt-4">
        <Button
          onClick={onClose}
          type="button"
          className="!rounded-full border border-[#fec733] !bg-transparent text-black dark:text-white hover:!bg-black/5 dark:hover:!bg-white/10"
        >
          Close
        </Button>
        <Button
          type="submit"
          disabled={isSubmitting || isLoading}
          className="!rounded-full text-white"
          style={{
            background: 'linear-gradient(180deg, #fec733, #253926)',
            border: '1px solid #fec733',
          }}
        >
          {isLoading ? 'Saving...' : 'Save'}
        </Button>
      </div>
    </form>
  );
};

export default AccountForm;
