import { MarketType } from '@/types/betPlace';
import { Market, Runner } from '@/types/market';
import { Icons } from '@/utils/Icons';
import React, { useState } from 'react';
import { useSelector } from 'react-redux';
import InnerMarketRow from './InnerMarketRow';
import BetSlip from '@/components/BetSlip';
import { RootState } from '@/store';
import { valueFormatter } from '@/helpers';
import { useCashout } from '../Hooks/useCashOut';
import { useParams } from 'react-router-dom';
type Variation = 'primary' | 'secondary';
interface MarketPanelProps {
  eventName?: string;
  competitionName?: string;
  marketName?: string;
  marketData: Market;
  runnersData: Runner[];
  type?: 'inner' | 'outer';
  min?: number | string | null;
  max?: number | string | null;
  variation?: Variation;
  oddsClassName?: string;
  marketCategory: MarketType;
  defaultExpanded?: boolean;
}

const MarketPanel: React.FC<MarketPanelProps> = ({
  eventName,
  competitionName,
  marketName,
  marketData,
  runnersData,
  type = 'inner',
  min,
  max,
  variation,
  oddsClassName,
  marketCategory,
  defaultExpanded = true,
}) => {
  const { eventId } = useParams();
  const [isExpanded, setIsExpanded] = useState(true);
  const betDetails = useSelector((s: RootState) => s.betPlace.betDetails);
  const isCompetition = runnersData.length > 2 && competitionName?.trim() === eventName?.trim();
  const { handleCashout, isAuthenticated, isCashoutAvailable } = useCashout(eventId!, marketData);

  const isTwoRunnerMarket = runnersData?.length === 2;
  const isCashoutEnabled = isTwoRunnerMarket && isCashoutAvailable;

  return (
    <div>
      <div className=" rounded-[16px]">
        <div
          style={{ background: 'linear-gradient(#fec733, #fbac40)' }}
          className="flex justify-between items-center  px-1 h-[30px]"
        >
          <div className="flex gap-2 items-center">
            <div className="text-[12px] md:text-[14px] font-bold  uppercase text-black dark:text-white">
              {marketName}{' '}
            </div>
          </div>
          <div className="flex items-center gap-1">
            {isAuthenticated && isTwoRunnerMarket && (
              <button
                disabled={!isCashoutEnabled}
                onClick={handleCashout}
                style={{
                  backgroundColor: isCashoutEnabled ? '#026d02' : 'black',
                  backgroundImage: isCashoutEnabled ? 'linear-gradient(#07af07, #026d02)' : 'black',
                }}
                className="text-white text-[11px] disabled:bg-black  w-[90px] text-center rounded h-[20px]"
              >
                Cash Out
              </button>
            )}
            <div
              className="text-[10px] text-black cursor-pointer transition-transform duration-200"
              style={{ transform: isExpanded ? 'rotate(0deg)' : 'rotate(-90deg)' }}
              onClick={() => setIsExpanded((prev) => !prev)}
            >
              <Icons.arrowDown />
            </div>
          </div>
        </div>
        {isExpanded && (
          <div className=" text-sm flex items-center justify-between p-0.5 border-b border-[#D9D9D9] dark:border-[#313131]">
            {/* <div>
            {} {marketCategory === 'NORMAL' ? 'Market' : eventName}
          </div> */}
            <div className="text-[10px] font-bold space-x-2 text-[#00000080] dark:text-[#F0F0F080]">
              <span>Min: {min ? valueFormatter.format(Number(min)) : ''}</span>
              <span>Max: {max ? valueFormatter.format(Number(max)) : ''}</span>
            </div>
            <div className="flex justify-center items-center gap-0.5 w-max md:w-full md:max-w-[400px] text-black">
              {variation && (
                <>
                  <span
                    className="w-[65px]  text-center text-[10px] font-bold rounded-t-[5px]"
                    style={{ backgroundColor: variation === 'secondary' ? '#FAA9BA' : '#72BBEF' }}
                  >
                    {variation === 'secondary' ? 'No' : 'Back'}
                  </span>
                  <span
                    className="w-[65px]  text-center text-[10px] font-bold rounded-t-[5px]"
                    style={{ backgroundColor: variation === 'secondary' ? '#72BBEF' : '#FAA9BA' }}
                  >
                    {variation === 'secondary' ? 'Yes' : 'Lay'}
                  </span>
                </>
              )}
            </div>
          </div>
        )}
      </div>
      {isExpanded && (
        <>
          {runnersData.map((runner: Runner, idx: number) => (
            <React.Fragment key={runner.selectionId || idx}>
              <InnerMarketRow
                runnersData={runner}
                oddsClassName={oddsClassName}
                marketData={marketData}
                marketCategory={marketCategory}
                min={min}
                max={max}
              />
              {isCompetition &&
                betDetails?.selectionId === runner.selectionId &&
                betDetails?.marketId === marketData.marketId && (
                  <div className="pt-2 pb-4 md:px-1">
                    <BetSlip />
                  </div>
                )}
            </React.Fragment>
          ))}
        </>
      )}
    </div>
  );
};

export default MarketPanel;
