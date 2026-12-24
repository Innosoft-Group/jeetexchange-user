import CustomInput from '@/components/common/CustomInput';
import CustomInputTwo from '@/components/common/CustomInputTwo';
import { Button } from '@/components/ui/button';
import { useAddUpiAccountMutation } from '@/store/api/accountApi';
import { UpiFormValues, upiSchema } from '@/utils/validations';
import { zodResolver } from '@hookform/resolvers/zod';
import React from 'react';
import { SubmitHandler, useForm } from 'react-hook-form';
import { toast } from 'react-toastify';

const UpiForm = ({ onClose }: { onClose: () => void }) => {
  const [addUpiAccount, { isLoading }] = useAddUpiAccountMutation();
  const {
    control,
    handleSubmit,
    formState: { isSubmitting },
  } = useForm<UpiFormValues>({
    resolver: zodResolver(upiSchema),
    defaultValues: {
      name: '',
      upi: '',
      phone: '',
    },
  });

  const onSubmit: SubmitHandler<UpiFormValues> = async (data) => {
    try {
      await addUpiAccount({
        name: data.name,
        upiId: data.upi,
        number: data.phone,
        type: 'QR1',
      }).unwrap();

      toast.success('UPI account added successfully');
      onClose();
    } catch (error: any) {
      toast.error(error?.data?.message || 'Failed to add UPI account');
    }
  };
  const inputClassName =
    ' text-black text-[12px] sm:text-sm h-[38px] rounded-lg border-[#fec733] dark:border-[#808080]';
  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-2">
      <CustomInputTwo
        name={'name'}
        control={control}
        label={'Name *'}
        placeholder={'Name'}
        labelClassName="text-black dark:text-white"
        inputClassName={inputClassName}
      />
      <CustomInputTwo
        name={'upi'}
        control={control}
        label={'UPI *'}
        placeholder={'UPI'}
        labelClassName="text-black dark:text-white"
        inputClassName={inputClassName}
      />
      <CustomInputTwo
        name={'phone'}
        control={control}
        type="tel"
        label={'Phone Number *'}
        placeholder={'Enter Phone Number'}
        labelClassName="text-black dark:text-white"
        inputClassName={inputClassName}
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

export default UpiForm;
