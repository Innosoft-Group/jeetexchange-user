import { showToastMessage } from '@/helpers';
import { useIsDemoUser } from '@/hooks/redux';
import { formatNumber } from '@/utils';
import { Icons } from '@/utils/Icons';
import { zodResolver } from '@hookform/resolvers/zod';
import React, { useEffect, useMemo, useState } from 'react';
import { Controller, useForm } from 'react-hook-form';
import CryptoRateConvertor from './CryptoRateConvertor';
import { Button } from '@/components/ui/button';
import { Loader2 } from 'lucide-react';
import { createDepositSchema, DepositFormType } from '@/utils/validations';
import { useUploadFileMutation } from '@/store/api/accountApi';
import { CryptoNetwork } from '@/types/deposit';
interface FormProps<T> {
  loader: boolean;
  conversionRate?: number | string;
  details?: T;
  type?: string;
  min?: string | number;
  max?: string | number;
  onSubmit: (data: DepositFormType) => void;
  disabled?: Boolean;
  triggerReset?: number;
  network?: CryptoNetwork;
}
function Form<T>({
  loader,
  details,
  conversionRate,
  type = 'wallet',
  min = 500,
  max = 50000,
  onSubmit,
  disabled,
  triggerReset,
  network,
}: FormProps<T>) {
  const [fileName, setFileName] = useState('');
  const [uploadFile, { isLoading }] = useUploadFileMutation();
  const isDemoUser = useIsDemoUser();
  const schema = useMemo(() => createDepositSchema(Number(min), Number(max)), [min, max]);
  const {
    handleSubmit,
    register,
    control,
    reset,
    trigger,
    getValues,
    setValue,
    watch,
    formState: { errors },
  } = useForm<DepositFormType>({
    resolver: zodResolver(schema),
    mode: 'onChange',
    defaultValues: {
      type: type === 'crypto' ? 'crypto' : 'wallet',
      crypto: 0,
      fiat: 0,
      amount: 0,
      utr: '',
      paymentProof: '',
    },
  });

  const amount = watch('amount');

  useEffect(() => {
    reset();
    setFileName('');
  }, [triggerReset]);

  const increaseAmount = async (value: number) => {
    if (type === 'crypto') {
      const crypto = Number(getValues('crypto') || 0) + value;
      setValue('crypto', crypto);
      setValue('fiat', Number(conversionRate) * crypto);
      await trigger('fiat');
    } else {
      setValue('amount', Number(amount || 0) + value);
      await trigger('amount');
    }
  };

  const decreaseAmount = async () => {
    const newAmount = Math.max(0, Number(amount || 0) - 50);
    setValue('amount', newAmount);

    if (type !== 'crypto') await trigger('amount');
  };

  const handleFileSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    const toastId = { id: 'file-select' };
    if (!file) return;

    const validTypes = ['image/jpeg', 'image/png', 'image/jpg', 'image/webp'];
    const maxSize = 5 * 1024 * 1024;

    if (!validTypes.includes(file.type)) {
      showToastMessage('error', 'Please upload a valid image (JPG, JPEG, PNG, WEBP)');
      e.target.value = '';
      setFileName('');
      return;
    }

    if (file.size > maxSize) {
      showToastMessage('error', 'File must be less than 5MB');
      e.target.value = '';
      setFileName('');
      return;
    }

    try {
      const res = await uploadFile(file).unwrap();
      showToastMessage('success', 'Uploaded Successfully!');
      setValue('paymentProof', res.url);
      setFileName(file.name);
    } catch (err) {
      showToastMessage('error', 'Upload failed, please try again.');
      e.target.value = '';
      setFileName('');
    }
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className={`rounded-[10px] bg-white dark:bg-darkPanelBg border border-[#fec733] dark:border-[#808080] p-2 md:p-3 space-y-4 text-black dark:text-white ${(disabled || isDemoUser) && 'opacity-70 pointer-events-none'}`}
    >
      <h2 className="pb-2 border-b border-[#fec733] dark:border-[#808080] text-lg font-bold">
        Account
      </h2>

      {/* FILE UPLOAD */}
      <div className="space-y-2">
        <p className="font-medium text-black dark:text-white text-sm xs:text-base">
          Upload Your Payment Proof
        </p>

        <input
          type="file"
          id="cryptoPaymentProof"
          {...register('paymentProof')}
          onChange={handleFileSelect}
          className="hidden"
        />

        <div className="flex items-center gap-3">
          <label
            htmlFor="cryptoPaymentProof"
            className="inline-block px-4 py-2 text-white rounded-lg cursor-pointer text-sm"
            style={{ background: 'linear-gradient(180deg, #fec733, #253926)' }}
          >
            Choose File
          </label>

          {fileName && (
            <span className="inline-flex items-center gap-2 text-sm text-black dark:text-white">
              <span className="line-clamp-1">{fileName}</span>
              <button
                type="button"
                onClick={() => {
                  setFileName('');
                  setValue('paymentProof', '');
                }}
                className="text-red-500"
              >
                <Icons.trash className="h-4 w-4" />
              </button>
            </span>
          )}
        </div>

        {errors.paymentProof && 'message' in errors.paymentProof && (
          <p className="text-xs text-red-600">{errors.paymentProof.message as string}</p>
        )}
      </div>

      {/* UTR/Transaction Hash */}
      <div className="flex flex-col gap-y-2">
        <label className="text-black dark:text-white">
          {type === 'crypto' ? 'Transaction Hash' : ' Unique Transaction Reference'}
          <span className="text-red-500 pl-1">*</span>
        </label>

        <Controller
          control={control}
          name="utr"
          render={({ field }) => (
            <input
              {...field}
              type="text"
              className="px-3 py-2.5 border dark:border-white rounded-[4px] bg-white dark:bg-transparent text-sm text-black dark:text-white"
              placeholder={type === 'crypto' ? 'Transaction Hash' : 'Enter 8-22 character UTR'}
              maxLength={type === 'crypto' ? 100 : 22}
              onChange={(e) => {
                let value = e.target.value;
                if (type !== 'crypto') {
                  value = value.replace(/[^a-zA-Z0-9]/g, '').toUpperCase();
                } else value = value.replace(/\s+/g, '');

                field.onChange(value);
              }}
            />
          )}
        />

        {errors.utr && <p className="text-xs text-red-600">{errors.utr.message}</p>}
      </div>

      {/* AMOUNT */}
      <div className="space-y-2">
        <div className="flex flex-wrap justify-between items-end xs:items-center">
          <label className="text-sm xs:text-base font-medium text-black dark:text-white">
            Amount <span className="text-red-500">*</span>
          </label>
          <div className="text-11 font-medium xs:text-xs text-black dark:text-white max-w-[70%] sm:max-w-full">
            <p className="hidden sm:block">
              The deposit amount must be between{' '}
              <span className="font-semibold text-black dark:text-white">{formatNumber(min)}</span>{' '}
              (min) and{' '}
              <span className="font-semibold text-black dark:text-white">{formatNumber(max)}</span>{' '}
              (max).
            </p>
            <p className="sm:hidden">
              Deposit between{' '}
              <span className="font-semibold text-black dark:text-white">{formatNumber(min)}</span>{' '}
              and{' '}
              <span className="font-semibold text-black dark:text-white">{formatNumber(max)}</span>
            </p>
          </div>
        </div>

        {type === 'crypto' ? (
          <>
            <CryptoRateConvertor
              conversionRate={conversionRate}
              control={control}
              cryptoName="crypto"
              fiatName="fiat"
              // cryptoIcon="/images/wallet-bank/crypto.svg"
              cryptoIcon={
                '/images/wallet-bank/' +
                (network?.paymentOptions[0]?.symbol === 'TRC20_USDT' ? 'trc20.png' : 'bep20.png')
              }
              fiatIcon="/images/wallet-bank/rupee.png"
              cryptoLabel="USDT"
              fiatLabel="INR"
              getValues={getValues}
              setValue={setValue}
              trigger={trigger}
              min={min}
              max={max}
              swap={() => {
                const c = getValues('crypto');
                const f = getValues('fiat');
                setValue('crypto', f);
                setValue('fiat', c);
              }}
            />

            {/* CRYPTO ERRORS */}
            {'crypto' in errors && (
              <p className="text-xs text-red-600">{errors?.crypto?.message}</p>
            )}
            {'fiat' in errors && <p className="text-xs text-red-600">{errors?.fiat?.message}</p>}
          </>
        ) : (
          <>
            <div className="flex items-center border border-green-400 bg-white rounded-lg overflow-hidden">
              <span className="px-3 border-r-2 border-gray-400">
                <img src="/images/wallet-bank/rupee.png" alt="" />
              </span>

              <Controller
                control={control}
                name="amount"
                render={({ field: { onChange, value, ...field } }) => (
                  <input
                    {...field}
                    value={value ?? ''}
                    onChange={(e) => {
                      const inputValue = e.target.value;
                      if (inputValue === '') {
                        onChange('');
                        return;
                      }

                      if (/^\d*\.?\d*$/.test(inputValue)) {
                        const numValue = inputValue ? Number(inputValue) : '';
                        onChange(numValue);
                      }
                    }}
                    maxLength={8}
                    type="text"
                    className="flex-1 text-black w-full px-2 py-2 outline-none placeholder:text-sm"
                    placeholder="Enter Deposit Amount"
                  />
                )}
              />

              <button
                type="button"
                onClick={decreaseAmount}
                className="px-4 py-2 border-l border-[#fec733] dark:border-[#808080] font-bold text-black"
              >
                -
              </button>

              <button
                type="button"
                onClick={() => increaseAmount(50)}
                className="px-4 py-2 border-l border-[#fec733] dark:border-[#808080] font-bold text-black"
              >
                +
              </button>
            </div>

            {'amount' in errors && <p className="text-xs text-red-600">{errors.amount?.message}</p>}
          </>
        )}
      </div>

      {/* QUICK AMOUNT BUTTONS */}
      <div className="grid grid-cols-3  gap-3 text-center">
        {[500, 1000, 5000, 10000, 50000, 100000].map((v) => {
          const currentValue =
            type === 'crypto' ? Number(watch('crypto') || 0) : Number(amount || 0);
          const isActive = currentValue === v;

          return (
            <button
              key={v}
              type="button"
              onClick={() => increaseAmount(v)}
              className={`py-2 rounded-xl border text-sm transition text-black dark:text-white ${
                isActive ? 'border-[#fec733] text-white' : 'border-[#fec733] dark:border-[#808080]'
              }`}
              style={
                isActive
                  ? { background: 'linear-gradient(180deg, #fec733, #253926)', color: '#fff' }
                  : {}
              }
            >
              +{v.toLocaleString()}
            </button>
          );
        })}
      </div>

      {/* SUBMIT BUTTON */}
      <Button
        type="submit"
        disabled={Boolean(disabled) || loader || isLoading || isDemoUser}
        className="w-full text-white py-1.5 rounded-lg text-lg font-semibold flex justify-center items-center"
        style={{ background: 'linear-gradient(180deg, #fec733, #253926)' }}
      >
        {isLoading || loader ? <Loader2 className="mx-auto h-4 w-4 animate-spin" /> : 'Submit'}
      </Button>
    </form>
  );
}

export default Form;
