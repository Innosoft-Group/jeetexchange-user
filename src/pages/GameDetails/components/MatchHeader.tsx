import { useState } from 'react';
import dayjs from 'dayjs';
import { FaBolt } from 'react-icons/fa6';
import { useIsAuthenticated } from '@/hooks';
import BottomSheetModal from '@/components/common/BottomSheetModal';
import OneClickBettingSection from '@/components/OneClickBettingSection';

type Props = {
  eventName?: string;
  startTime?: string;
};

const MatchHeader = (props: Props) => {
  const isAuthenticated = useIsAuthenticated();
  const [isOneClickOpen, setIsOneClickOpen] = useState(false);
  const formatDateTime = (date?: string) => (date ? dayjs(date).format('DD/MM/YYYY HH:mm') : '');

  return (
    <div className="maintitlebgimage flex items-center justify-between h-[30px] px-1 gap-2">
      <div className="flex items-center gap-2 flex-1 min-w-0">
        <span className="text-[12px] md:text-[14px] font-bold text-white whitespace-nowrap truncate min-w-0">
          {props.eventName}
        </span>
      </div>

      <span className="shrink-0 text-[12px] md:text-[14px] font-bold text-white whitespace-nowrap">
        {formatDateTime(props.startTime)}
      </span>
      <div className="flex items-center gap-2 shrink-0">
        {isAuthenticated && (
          <button
            type="button"
            onClick={() => setIsOneClickOpen(true)}
            className="lg:hidden flex items-center gap-1 rounded bg-[#FEC733] px-1.5 py-[1px] text-[11px] font-bold text-black active:scale-95"
          >
            <FaBolt className="h-2.5 w-2.5" />1 Click
          </button>
        )}
      </div>

      <BottomSheetModal isOpen={isOneClickOpen} onClose={() => setIsOneClickOpen(false)}>
        <OneClickBettingSection />
      </BottomSheetModal>
    </div>
  );
};

export default MatchHeader;
