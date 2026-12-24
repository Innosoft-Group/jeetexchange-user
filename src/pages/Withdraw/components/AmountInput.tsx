import { Control, Controller, useFormContext, FieldValues, Path } from 'react-hook-form';
interface AmountInputProps<T extends FieldValues> {
  name: Path<T>;
  control: Control<T>;
  min?: number;
  max?: number;
  quickAmounts?: number[];
  label?: string;
  placeholder?: string;
  icon?: string;
  required?: boolean;
  className?: string;
}

function AmountInput<T extends FieldValues>({
  name,
  control,
  min = 100,
  max = 10000,
  quickAmounts = [500, 1000, 5000, 10000, 25000],
  label = 'Amount',
  placeholder = 'Enter Amount',
  icon = '/images/wallet-bank/rupee.png',
  required = true,
  className = '',
}: AmountInputProps<T>) {
  const {
    setValue,
    watch,
    trigger,
    formState: { errors },
  } = useFormContext<T>();

  const amount = watch(name) as number;

  const increaseAmount = async (value: number) => {
    const newAmount = String(Number(amount || 0) + value);
    setValue(name, newAmount as any);
    await trigger(name);
  };

  const decreaseAmount = async () => {
    const newAmount = String(Math.max(0, Number(amount || 0) - 50));
    setValue(name, newAmount as any);
    await trigger(name);
  };

  const error = errors[name];

  if (max < min) {
    return (
      <div className={`space-y-2 ${className}`}>
        <label className="text-[12px] sm:text-sm md:text-base font-medium text-black dark:text-white">
          {label} {required && <span className="text-red-500">*</span>}
        </label>
        <p className="text-[12px] sm:text-sm text-red-600">
          You need at least ₹{min.toFixed(2)} in your account to make a withdrawal. Your current
          balance is ₹{Math.max(0, max).toFixed(2)}.
        </p>
      </div>
    );
  }

  return (
    <div className={`space-y-2 ${className}`}>
      {/* Label & Range Info */}
      <div className="flex flex-wrap justify-between items-center gap-1">
        <label className="text-[12px] sm:text-sm md:text-base font-medium text-black dark:text-white">
          {label} {required && <span className="text-red-500">*</span>}
        </label>
        <p className="hidden sm:block text-[12px] md:text-sm text-black dark:text-white">
          The Withdraw amount must be between <span>{min.toFixed(2)}</span> (min) and{' '}
          <span>{max.toFixed(2)}</span> (max).
        </p>
        <p className="sm:hidden text-[12px] text-black dark:text-white">
          Withdraw between <span>{min}</span> and <span>{max}</span>
        </p>
      </div>

      {/* Input Field */}
      <div className="flex items-center border border-[#fec733] dark:border-[#808080] bg-white dark:bg-transparent rounded-lg overflow-hidden">
        <span className="px-3 border-r border-[#fec733] dark:border-[#808080]">
          <img src={icon} className="w-6" alt="" />
        </span>

        <Controller
          name={name}
          control={control}
          render={({ field: { onChange, value, ...field } }) => (
            <input
              {...field}
              value={value ?? ''}
              onChange={async (e) => {
                const val = e.target.value;
                if (/^\d*\.?\d*$/.test(val)) {
                  onChange(val);
                  // await trigger(name);
                }
              }}
              type="text"
              maxLength={8}
              placeholder={placeholder}
              className="w-full flex-1 px-3 py-2.5 outline-none text-[12px] sm:text-sm md:text-base text-black dark:text-white bg-transparent placeholder:text-[12px] sm:placeholder:text-sm"
            />
          )}
        />

        <button
          type="button"
          onClick={decreaseAmount}
          className="px-4 py-2.5 font-bold text-[12px] sm:text-sm text-black dark:text-white border-l border-[#fec733] dark:border-[#808080]"
        >
          -
        </button>

        <button
          type="button"
          onClick={() => increaseAmount(50)}
          className="px-4 py-2.5 font-bold text-[12px] sm:text-sm text-black dark:text-white border-l border-[#fec733] dark:border-[#808080]"
        >
          +
        </button>
      </div>

      {/* Error Message */}
      {error && <p className="text-[12px] text-red-600">{error.message as string}</p>}

      {/* Quick Amount Buttons */}
      {quickAmounts.length > 0 && (
        <div className="grid grid-cols-3 md:grid-cols-5 gap-2 text-center">
          {quickAmounts.map((v) => {
            const isActive = Number(amount || 0) === v;
            return (
              <button
                key={v}
                type="button"
                onClick={() => increaseAmount(v)}
                className={`py-2 rounded-xl border text-[12px] transition font-medium text-black dark:text-white ${
                  isActive
                    ? 'border-[#fec733] text-white'
                    : 'border-[#fec733] dark:border-[#808080]'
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
      )}
    </div>
  );
}

export default AmountInput;
