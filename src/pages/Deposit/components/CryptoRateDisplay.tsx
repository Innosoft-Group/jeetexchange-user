import { useClipboard } from '@/hooks';
import { formatNumber } from '@/utils';
import { Icons } from '@/utils/Icons';
import { showToastMessage } from '@/helpers';
interface CryptoRateDisplayProps {
  qr: string;
  walletAddress: string;
  cryptoValue: string | number;
  fiatValue: string | number;
  min: string;
  max: string;
  chain: string;
}
const CryptoRateDisplay = ({
  qr,
  walletAddress,
  chain,
  cryptoValue,
  fiatValue,
  min = '',
  max = '',
}: CryptoRateDisplayProps) => {
  const { copy } = useClipboard();
  const shortAddress =
    walletAddress && walletAddress.length > 11
      ? `${walletAddress.slice(0, 6)}...${walletAddress.slice(-4)}`
      : walletAddress;
  return (
    <div className="w-full p-3 xs:p-6 pb-4">
      {/* QR + Wallet */}
      <div className="flex flex-col items-center space-y-3">
        <div className="bg-white p-4 rounded-xl border border-[#fec733] dark:border-[#808080]">
          <img
            src={qr}
            alt="QR"
            className="w-52 transition-transform duration-300 ease-out hover:scale-125 cursor-zoom-in"
          />
        </div>

        <div className="flex items-center gap-2 text-black dark:text-white font-semibold text-lg">
          {shortAddress}
          <button
            onClick={async () => {
              const success = await copy(walletAddress);
              if (success) {
                showToastMessage('success', 'Copied to clipboard!');
              }
            }}
            className="hover:opacity-70 hover:scale-110 transition-all duration-150"
          >
            <Icons.copy className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Current conversion rate */}
      <div className="text-xs sm:text-sm text-black dark:text-white mt-4 pb-2 border-b border-[#fec733] dark:border-[#808080] flex items-center justify-between">
        Current conversion rate
        <div>
          <b>
            1 {chain} = {fiatValue} INR
          </b>
        </div>
      </div>

      <div className="text-xs sm:text-sm text-black dark:text-white mt-5 pb-2 border-b border-[#fec733] dark:border-[#808080] flex items-center justify-between">
        Deposit between
        <div>
          <b>{min}</b> (min) and <b>{max}</b> (max)
        </div>
      </div>
    </div>
  );
};

export default CryptoRateDisplay;
