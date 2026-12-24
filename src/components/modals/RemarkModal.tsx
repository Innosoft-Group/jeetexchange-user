import useModalAnimation from '@/hooks/useModalAnimation';
import useOutsideClick from '@/hooks/useOutsideClick';
import { useLockBodyScroll } from '@/hooks';
import { Icons } from '@/utils/Icons';
import { useRef } from 'react';
import { createPortal } from 'react-dom';
interface RemarkModalProps {
  isOpen: boolean;
  onClose: () => void;
  remark?: string;
}

function RemarkModal({ isOpen, onClose, remark }: RemarkModalProps) {
  const modalRef = useRef<HTMLDivElement>(null);
  const { animate, handleClose } = useModalAnimation({ isOpen, onClose });
  useOutsideClick(modalRef, handleClose);
  useLockBodyScroll(isOpen);

  if (!isOpen) return null;

  return createPortal(
    <div className="fixed inset-0 z-[9999] flex items-end md:items-center pt-10 justify-center bg-black/30">
      <div
        ref={modalRef}
        className={`rounded-t-[10px] md:rounded-[20px] overflow-hidden bg-white dark:bg-darkPanelBg border border-[#fec733] dark:border-[#808080] shadow-[0px_4px_7px_0px_#80808040] text-black dark:text-white w-full md:max-w-[619px] transform transition-all duration-300 ease-out ${animate ? 'translate-y-0 opacity-100' : '-translate-y-1/2 opacity-0'}`}
      >
        <div className="md:hidden py-[9px] px-6 flex items-center justify-center border-b border-[#fec733] dark:border-[#808080]">
          <span className="w-[99px] h-[4px] rounded-full bg-black/20 dark:bg-white/50"> </span>
        </div>
        <div className="flex items-center justify-between border-b border-[#fec733] dark:border-[#808080] px-6 py-[18px]">
          <h3 className="font-medium text-xl">Remark</h3>

          <button type="button" onClick={handleClose} className="" aria-label="Close">
            <Icons.close size={24} className="text-[#8D8D8D] " />
          </button>
        </div>

        <div className="px-6 py-10 text-lg space-y-2 min-h-[320px]">
          {remark || 'No remark available for this transaction.'}
        </div>
      </div>
    </div>,
    document.body
  );
}

export default RemarkModal;
