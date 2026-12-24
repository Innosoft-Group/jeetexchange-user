import { valueFormatter } from '@/helpers';
import { RaceMarketData } from '@/types/market';
import { formatNumber } from '@/utils';
import { Icons } from '@/utils/Icons';
import React, { memo } from 'react';
import RacingRow from './RacingRow';
import dayjs from 'dayjs';
import { useParams } from 'react-router-dom';
interface RaceMarketProps {
  data: RaceMarketData;
}

const RacingDetails: React.FC<RaceMarketProps> = ({ data: marketData }) => {
  const runnerList = React.useMemo(() => {
    if (!marketData?.runners) return [];

    return [...marketData.runners].sort(
      (a, b) => Number(a?.sortPriority ?? 0) - Number(b?.sortPriority ?? 0)
    );
  }, [marketData?.runners]);
  return (
    <div className="bg-white dark:bg-darkPanelBg">
      <div className=" rounded-[16px]">
        <div
          style={{ background: 'linear-gradient(#fec733, #fbac40)' }}
          className="flex justify-between items-center  px-1 h-[30px]"
        >
          <div className=" flex items-center gap-2">
            <span className=" text-[12px] md:text-[14px] font-bold  uppercase text-black dark:text-white">
              <h4>{marketData.marketName} </h4>
            </span>
          </div>
          {/* <span className="text-green-500">Open</span> */}
          <div className=" text-[12px] md:text-[14px] font-bold  uppercase text-black dark:text-white">
            <h3>{dayjs(marketData.marketStartTime).format('MMM DD, YYYY h:mm A')} </h3>

            {/* <span>Min:{formatNumber(bettingConfig?.minBetAmount)}</span>

            <span>MAX:{formatNumber(bettingConfig?.maxBetAmount)}</span> */}
          </div>
        </div>
        <div className=" text-sm flex items-center justify-between p-0.5 border-b border-[#D9D9D9] dark:border-[#313131]">
          {/* <div>
            {} {marketCategory === 'NORMAL' ? 'Market' : eventName}
          </div> */}
          <div className="text-[10px] font-bold space-x-2 text-[#00000080] dark:text-[#F0F0F080]">
            <span>Min: {marketData?.minBetAmount ? valueFormatter.format(Number(marketData.minBetAmount)) : ''}</span>
            <span>Max: {marketData?.maxBetAmount ? valueFormatter.format(Number(marketData.maxBetAmount)) : ''}</span>
          </div>
          <div className="flex justify-center items-center gap-0.5 w-max md:w-full md:max-w-[400px] text-black">
            <>
              <span
                className="w-[65px]  text-center text-[10px] font-bold rounded-t-[5px]"
                style={{ backgroundColor: '#72BBEF' }}
              >
                Back
              </span>
              <span
                className="w-[65px]  text-center text-[10px] font-bold rounded-t-[5px]"
                style={{ backgroundColor: '#FAA9BA' }}
              >
                Lay
              </span>
            </>
          </div>
        </div>
      </div>
      {runnerList &&
        runnerList.length > 0 &&
        runnerList.map((item) => {
          return (
            <RacingRow
              marketStatus={marketData?.status || ''}
              data={item}
              key={item.selectionId}
              marketData={marketData}
            />
          );
        })}
    </div>
  );
};

export default memo(RacingDetails);
