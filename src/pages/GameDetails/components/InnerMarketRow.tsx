import { MarketType } from '@/types/betPlace';
import { Market, Runner } from '@/types/market';
import React, { useState } from 'react';
import Marquee from 'react-fast-marquee';
import { useInnerMarketRow } from '../Hooks/useInnerMarketRow';
import OddButton from '@/components/OddButton';
import BetSlip from '@/components/BetSlip';
import BookListModal from '@/components/BookListModal';
import { formatNumber } from '@/utils';
import BottomSheetModal from '@/components/common/BottomSheetModal';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { resetBetDetails } from '@/store/slices/betSlice';
import { RootState } from '@/store';
import InnerOddButton from '@/components/InnerOddButton';
import { FaInfoCircle } from 'react-icons/fa';
import { IoClose } from 'react-icons/io5';
import { Popover, PopoverTrigger, PopoverContent } from '@/components/ui/popover';
import * as PopoverPrimitive from '@radix-ui/react-popover';
import { useMarketExposureData } from '@/hooks/useMarketExposureData';
import { useExtraMarketExposure } from '@/hooks/useExtraMarketExposure';
interface InnerMarketRowProps {
  marketData: Market;
  runnersData: Runner;
  oddsClassName?: string;
  reverseOddsOrder?: boolean;
  marketCategory: MarketType;
  min?: string | number | null;
  max?: string | number | null;
}
const InnerMarketRow: React.FC<InnerMarketRowProps> = ({
  marketData,
  runnersData,
  oddsClassName = 'justify-center',
  reverseOddsOrder = false,
  marketCategory,
  min,
  max,
}) => {
  const {
    gameType,
    totalOdds,
    renderOdds,
    runnerName,
    selectionId,
    betDetails,
    exposureFromBookset,
    totalExposure,
    blockedStatus,
    handleSetBetDetails,
  } = useInnerMarketRow({
    reverseOddsOrder,
    marketData,
    runnersData,
    marketCategory,
    min,
    max,
  });
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const isAuthenticated = useSelector((state: RootState) => state.auth.isAuthenticated);
  const handleClose = () => {
    dispatch(resetBetDetails());
  };
  if (!runnersData) return null;
  const [openBookModal, setOpenBookModal] = useState(false);

  const formatK = (val: string | number | null | undefined) => {
    const n = Number(val);
    if (isNaN(n)) return '-';
    const compact = (num: number, suffix: string) =>
      `${num.toFixed(1).replace(/\.0$/, '')}${suffix}`;
    if (n >= 100000) return compact(n / 100000, 'L');
    if (n >= 1000) return compact(n / 1000, 'K');
    return n.toString();
  };
  const { getBooksetBySelectionId } = useMarketExposureData(marketData.marketId);
  const extraMarketExposure = useExtraMarketExposure(marketData, runnersData?.selectionId);
  const exposure = extraMarketExposure ?? getBooksetBySelectionId(runnersData?.selectionId ?? '');
  const isOddEvenMarket = marketData?.gameType?.toLowerCase() === 'oddeven';
  return (
    <>
      <div className=" border-b    py-0.5">
        <div className="flex justify-between items-center w-full">
          <div
            title={runnerName}
            className="text-[12px]  md:text-[14px] font-semibold  capitalize text-black dark:text-white"
          >
            <p>{runnerName}</p>
            {marketCategory === 'FANCY' ? (
              <div className="flex items-center gap-1">
                {exposure !== 0 && (
                  <span
                    className={`text-[12px] font-semibold ${exposure > 0 ? 'text-[#64b000]' : exposure < 0 ? 'text-[red]' : 'text-[#7C7D81]'} leading-[16px]`}
                  >
                    {exposure.toFixed(2)}
                  </span>
                )}
                {gameType?.toLowerCase() === 'session' && exposureFromBookset !== 0 && (
                  <button
                    onClick={() => setOpenBookModal(true)}
                    disabled={exposureFromBookset === 0}
                    className="
                text-white disabled:opacity-30 bg-[#0DCAF0] rounded-[6px] px-1 py-0.5   text-[9px] md:text-11 shadow-xl font-bold flex items-center"
                  >
                    Book
                  </button>
                )}
              </div>
            ) : null}
          </div>

          {/* Odds Section */}
          <div
            className={`md:w-[400px] shrink-0 flex items-center justify-center gap-2 ${oddsClassName}`}
          >
            <div className="relative flex items-center gap-2 ">
              {marketCategory !== 'FANCY' && totalExposure ? (
                <div
                  className={`bg-primary/20 rounded px-2 py-0.5 md:absolute -left-2 md:-translate-x-full text-xs font-bold flex items-center ${
                    totalExposure < 0 ? 'text-red-500' : 'text-green-500'
                  }`}
                >
                  {totalExposure.toFixed(2)}
                </div>
              ) : null}

              {/* FANCY BOOK BUTTON */}

              {marketCategory === 'FANCY' ? (
                <Popover>
                  <PopoverTrigger asChild>
                    <button className="text-[#FEC733] md:hidden">
                      <FaInfoCircle size={14} />
                    </button>
                  </PopoverTrigger>
                  <PopoverContent
                    align="end"
                    className="relative w-auto min-w-0 bg-[#FFFBCC] border-none rounded p-2 shadow-lg "
                  >
                    <PopoverPrimitive.Close className="absolute top-1 right-1 text-black/60 hover:text-black ">
                      <IoClose size={12} />
                    </PopoverPrimitive.Close>
                    <div className="text-[11px]  text-black whitespace-nowrap pr-4 ">
                      <div>Min / Max</div>
                      <div>
                        {formatK(min)} / {formatK(max)}
                      </div>
                    </div>
                  </PopoverContent>
                </Popover>
              ) : null}
              <div className="relative flex items-center justify-center gap-0.5">
                {renderOdds.map(({ type, items }) => {
                  const colorType = isOddEvenMarket ? 'back' : type;
                  return (items ?? []).map((odd, index) => (
                    <InnerOddButton
                      key={`${type}-${index}`}
                      runnersData={runnersData}
                      marketId={marketData?.marketId}
                      oddsCount={totalOdds}
                      price={odd.price}
                      size={odd.size}
                      type={colorType}
                      disabled={odd.price ? false : true}
                      position={colorType === 'back' ? items.length - index : index + 1}
                      onClick={() => {
                        if (!isAuthenticated) {
                          navigate('/login');
                          return;
                        }
                        handleSetBetDetails(
                          odd.price,
                          isOddEvenMarket ? 'BACK' : type.toUpperCase(),
                          marketCategory === 'FANCY' ? odd.size : null,
                          index,
                          isOddEvenMarket
                            ? `${runnersData?.runnerName ?? ''}- ${type === 'back' ? 'ODD' : 'EVEN'}`
                            : undefined
                        );
                      }}
                    />
                  ));
                })}

                {blockedStatus && (
                  <div className="capitalize rounded-[8px] absolute inset-0 bg-black/60 text-[#FF6464] flex items-center justify-center text-[10px] font-semibold">
                    {blockedStatus}
                  </div>
                )}
              </div>
              {marketCategory === 'FANCY' && (
                <div className="hidden md:block font-bold absolute left-full ml-2 text-[11px] leading-tight text-[#00000080] dark:text-[#F0F0F080]  whitespace-nowrap">
                  <div className="">Min / Max</div>
                  <div className="">
                    {formatK(min)} / {formatK(max)}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
        {marketCategory === 'FANCY' && marketData?.remark && (
          <Marquee speed={50} className="pt-0.5">
            <span className="text-[13px] text-[#bd0505] dark:text-white/90 px-1">
              {marketData.remark}
            </span>
          </Marquee>
        )}
      </div>
      {/* <BottomSheetModal
        isOpen={
          betDetails.selectionId === selectionId && betDetails.marketId === marketData.marketId
        }
        onClose={handleClose}
      >
        {betDetails.selectionId === selectionId && betDetails.marketId === marketData.marketId && (
          <div className="block lg:hidden border-b border-primary-light">
            <BetSlip />
          </div>
        )}
      </BottomSheetModal> */}

      {openBookModal && (
        <BookListModal
          open={openBookModal}
          marketId={marketData?.marketId || ''}
          onClose={() => setOpenBookModal(false)}
          selectionId={selectionId}
        />
      )}
    </>
  );
};

export default React.memo(InnerMarketRow, (prev, next) => {
  return (
    prev.marketData.marketId === next.marketData.marketId &&
    prev.marketData.remark === next.marketData.remark &&
    prev.runnersData === next.runnersData &&
    prev.marketCategory === next.marketCategory &&
    prev.min === next.min &&
    prev.max === next.max
  );
});
