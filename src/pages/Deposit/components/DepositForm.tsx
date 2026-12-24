import { useEffect, useState } from 'react';
import { SubmitHandler, useForm } from 'react-hook-form';
import CustomInput from '@/components/common/CustomInput';
import { DepositFormValues, depositSchema } from '@/utils/validations';
import { zodResolver } from '@hookform/resolvers/zod';
import CustomInputTwo from '@/components/common/CustomInputTwo';

const quickAmounts = [500, 1000, 5000, 10000, 50000, 100000];

type DepositFormProps = {
  onSubmit: (data: DepositFormValues) => Promise<void> | void;
  isSubmitting?: boolean;
  triggerReset?: number;
};

const DepositForm = ({ onSubmit, isSubmitting = false, triggerReset }: DepositFormProps) => {
  const [fileName, setFileName] = useState<string | null>(null);

  const {
    control,
    handleSubmit,
    setValue,
    getValues,
    watch,
    register,
    reset,
    formState: { errors, isSubmitting: isFormSubmitting },
  } = useForm<DepositFormValues>({
    resolver: zodResolver(depositSchema),
    defaultValues: {
      txnRef: '',
      amount: undefined,
      proof: undefined,
      agree: false,
    },
  });
  const amount = watch('amount');

  useEffect(() => {
    if (!triggerReset) return;
    reset();
    setFileName(null);
  }, [triggerReset]);

  const onFormSubmit: SubmitHandler<DepositFormValues> = async (data: DepositFormValues) => {
    if (!data.proof) return;
    await onSubmit(data);
  };

  return (
    <form
      onSubmit={handleSubmit(onFormSubmit)}
      className="rounded-[10px] bg-white dark:bg-darkPanelBg border border-[#fec733] dark:border-[#808080] p-2 md:p-3 space-y-4 text-black dark:text-white"
    >
      <h2 className="pb-2 border-b border-[#fec733] dark:border-[#808080] text-lg font-bold">
        Account
      </h2>
      {/* TXN REF */}
      <CustomInput
        name="txnRef"
        control={control}
        label="Unique Transaction Reference *"
        placeholder="Enter 8-22 character UTR"
        inputType="utr"
        maxLength={22}
      />

      {/* FILE UPLOAD */}
      <div>
        <label className="text-sm mb-1 block">
          Upload Payment Proof <span className="text-red-500">*</span>
        </label>

        <input
          type="file"
          id="fileUpload"
          className="hidden"
          accept="image/*,application/pdf"
          onChange={(e) => {
            const file = e.target.files?.[0];
            if (!file) return;

            setValue('proof', file, { shouldValidate: true });
            setFileName(file.name);
          }}
        />

        <label
          htmlFor="fileUpload"
          className="inline-block px-4 py-2 text-white rounded-lg cursor-pointer text-sm"
          style={{
            background: 'linear-gradient(180deg, #fec733, #253926)',
            border: '1px solid #fec733',
          }}
        >
          Choose File
        </label>

        {fileName && (
          <p className="text-green-600 dark:text-green-400 text-xs mt-1">
            ✔ File Uploaded Successfully
          </p>
        )}

        {errors.proof && <p className="text-red-500 text-xs">{errors.proof.message}</p>}
      </div>

      {/* AMOUNT */}
      <CustomInputTwo
        name="amount"
        control={control}
        label="Amount *"
        placeholder="Enter amount"
        type="number"
        inputMode="numeric"
        labelClassName="!text-black dark:!text-white"
        inputClassName="no-spinner"
        inputRules={{ maxLength: 10, minLength: 1 }}
        onKeyDown={(e: any) => {
          if (['e', 'E', '+', '-', '.'].includes(e.key)) {
            e.preventDefault();
          }
        }}
        onWheel={(e: React.WheelEvent<HTMLInputElement>) => e.currentTarget.blur()}
      />
      {/* QUICK AMOUNTS */}
      <div className="grid grid-cols-3 gap-3">
        {quickAmounts.map((amt) => (
          <button
            key={amt}
            type="button"
            onClick={() => {
              const prev = getValues('amount');
              const total = Number(prev) + Number(amt);
              setValue('amount', total, { shouldValidate: true });
            }}
            className={`py-2 rounded-xl border text-sm transition text-black dark:text-white ${
              amount === amt
                ? 'border-[#fec733] text-white'
                : 'border-[#fec733] dark:border-[#808080]'
            }`}
            style={
              amount === amt
                ? { background: 'linear-gradient(180deg, #fec733, #253926)', color: '#fff' }
                : {}
            }
          >
            +{amt.toLocaleString()}
          </button>
        ))}
      </div>

      {/* CHECKBOX */}
      <div className="flex items-center gap-2">
        <input type="checkbox" {...register('agree')} className="w-4 h-4 cursor-pointer" />
        <span className="text-sm">I Agree To Payment & Withdrawal Policy</span>
      </div>

      {errors.agree && <p className="text-red-500 text-xs">{errors.agree.message}</p>}

      {/* SUBMIT */}
      <button
        type="submit"
        disabled={isSubmitting || isFormSubmitting}
        className="w-full rounded-full text-white py-3 text-sm font-semibold disabled:opacity-50"
        style={{
          background: 'linear-gradient(180deg, #fec733, #253926)',
          border: '1px solid #fec733',
        }}
      >
        {isSubmitting || isFormSubmitting ? 'Submitting...' : 'Submit'}
      </button>
    </form>
  );
};

export default DepositForm;
