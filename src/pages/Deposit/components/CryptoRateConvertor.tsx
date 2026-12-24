import { Icons } from '@/utils/Icons';
import { Controller } from 'react-hook-form';

interface CryptoRateConvertorProps {
  conversionRate?: string | number;
  control: any;
  cryptoName: string; // field name for USDT
  fiatName: string; // field name for BDT
  cryptoIcon: string;
  fiatIcon: string;
  swap: () => void;
  getValues: (name: any) => any;
  setValue: (name: any, value: any) => void;
  trigger: any;
  cryptoLabel?: string;
  fiatLabel?: string;
  min: number | string;
  max: number | string;
}
function CryptoRateConvertor({
  conversionRate,
  control,
  cryptoName,
  fiatName,
  cryptoIcon,
  fiatIcon,
  swap,
  getValues,
  setValue,
  trigger,
  cryptoLabel = 'TRON',
  fiatLabel = 'INR',
  min,
  max,
}: CryptoRateConvertorProps) {
  return (
    <div className="relative w-full space-y-2">
      {/* ==================== TOP INPUT (CRYPTO) ==================== */}
      <div className="flex border border-[#fec733] dark:border-[#808080] bg-white dark:bg-transparent rounded-lg overflow-hidden">
        <Controller
          control={control}
          name={cryptoName}
          render={({ field: { onChange, value, ...field } }) => (
            <input
              {...field}
              type="text"
              step="any"
              placeholder="1"
              value={value ?? ''}
              onChange={(e) => {
                const val = e.target.value;
                if (!/^\d*$/.test(val)) return;
                onChange(val);
                if (val !== '') {
                  setValue(fiatName, Number(val) * Number(conversionRate));
                } else {
                  setValue(fiatName, '');
                }
              }}
              maxLength={8}
              className="w-full flex-1 px-2 sm:px-4 outline-none text-[12px] sm:text-sm md:text-[16px] text-black dark:text-white bg-transparent"
            />
          )}
        />

        <div className="px-1 sm:px-2 flex items-center justify-between gap-x-1 sm:gap-x-3">
          <span className="border border-[#fec733] dark:border-[#808080] rounded-lg p-1 bg-[#fec733]/10">
            <img src={cryptoIcon} alt="usdt" className="w-4 h-4 sm:w-5 sm:h-5" />
          </span>
          <span className="text-black dark:text-white text-[12px] sm:text-sm font-medium">
            {cryptoLabel}
          </span>
        </div>

        <button
          type="button"
          onClick={async () => {
            const val = Number(getValues(cryptoName) || 0);
            if (val <= 0) return;
            const next = val - 1;
            setValue(cryptoName, next);
            setValue(fiatName, next * Number(conversionRate));
            await trigger('fiat');
          }}
          className="px-2 sm:px-4 border-l border-[#fec733] dark:border-[#808080] font-bold text-[12px] sm:text-sm text-black dark:text-white"
        >
          -
        </button>

        <button
          type="button"
          onClick={async () => {
            const val = Number(getValues(cryptoName) || 0);
            const next = val + 1;
            setValue(cryptoName, next);
            setValue(fiatName, next * Number(conversionRate));
            await trigger('fiat');
          }}
          className="px-2 sm:px-4 py-2 border-l border-[#fec733] dark:border-[#808080] font-bold text-[12px] sm:text-sm text-black dark:text-white"
        >
          +
        </button>
      </div>

      {/* ==================== SWAP BUTTON (Floating) ==================== */}
      <div className="absolute left-[35%] sm:left-1/2 top-0 -translate-x-1/2 translate-y-[80%] sm:translate-y-[60%] z-10">
        <button
          type="button"
          // onClick={swap}
          className="p-2 rounded-full flex items-center justify-center text-white shadow-md hover:scale-105 transition"
          style={{ background: 'linear-gradient(180deg, #fec733, #253926)' }}
        >
          <Icons.swap className="w-4 h-4 sm:w-5 sm:h-5" />
        </button>
      </div>

      {/* ==================== BOTTOM INPUT (BDT) ==================== */}
      <div className="flex border border-[#fec733] dark:border-[#808080] bg-white dark:bg-transparent rounded-lg overflow-hidden">
        <Controller
          control={control}
          name={fiatName}
          render={({ field }) => (
            <input
              {...field}
              type="number"
              step="any"
              disabled
              placeholder={String(conversionRate ?? '')}
              onWheel={(e: React.WheelEvent<HTMLInputElement>) => e.currentTarget.blur()}
              className="w-full flex-1 px-2 sm:px-4 py-2 outline-none no-spinner text-[12px] sm:text-sm md:text-[16px] text-gray-500 dark:text-gray-400 bg-transparent"
            />
          )}
        />

        <div className="px-1 sm:px-2 flex items-center justify-between gap-x-1 sm:gap-x-3">
          <span className="border border-[#fec733] dark:border-[#808080] rounded-lg p-1 bg-[#fec733]/10">
            <img src={fiatIcon} alt="usdt" className="w-4 h-4 sm:w-5 sm:h-5" />
          </span>
          <span className="text-black dark:text-white text-[12px] sm:text-sm font-medium">
            {fiatLabel}
          </span>
        </div>
      </div>
    </div>
  );
}
export default CryptoRateConvertor;
