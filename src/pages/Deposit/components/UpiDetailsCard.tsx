import { useClipboard } from '@/hooks';
import { showToastMessage } from '@/helpers';
import { Icons } from '@/utils/Icons';

type Props = {
  name: string;
  upi: string;
  phone: string;
  qrImage: string;
  minDepositAmount?: string;
  maxDepositAmount?: string;
};

const Field = ({
  label,
  value,
  onCopy,
}: {
  label: string;
  value: string;
  onCopy?: () => void;
}) => (
  <div>
    <p className="text-sm font-medium mb-1 text-black dark:text-white">{label}</p>
    <div className="h-[44px] bg-[#D9D9D9] border border-[#fec733] dark:border-[#808080] rounded-[10px] px-2.5 flex items-center justify-between gap-2 text-black">
      <span className="truncate">{value}</span>
      {onCopy && (
        <button
          type="button"
          onClick={onCopy}
          className="shrink-0 hover:opacity-70 hover:scale-110 transition-all duration-150"
          aria-label={`Copy ${label}`}
        >
          <Icons.copy className="w-4 h-4" />
        </button>
      )}
    </div>
  </div>
);

const UpiDetailsCard = ({
  name,
  upi,
  phone,
  qrImage,
  minDepositAmount,
  maxDepositAmount,
}: Props) => {
  const { copy } = useClipboard();

  const handleCopyUpi = async () => {
    const success = await copy(upi);
    if (success) {
      showToastMessage('success', 'UPI ID copied to clipboard!');
    }
  };

  return (
    <div className="p-2 md:p-3 rounded-[20px] bg-white dark:bg-darkPanelBg border border-[#fec733] dark:border-[#808080] space-y-4">
      {qrImage && (
        <img
          src={qrImage}
          alt=""
          className="size-[230px] object-contain border border-[#fec733]/30 dark:border-white/30 rounded mx-auto"
        />
      )}
      <Field label="UPI" value={upi} onCopy={handleCopyUpi} />
      {(minDepositAmount !== undefined || maxDepositAmount !== undefined) && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Field label="Min Deposit" value={minDepositAmount ?? '-'} />
          <Field label="Max Deposit" value={maxDepositAmount ?? '-'} />
        </div>
      )}
    </div>
  );
};

export default UpiDetailsCard;
