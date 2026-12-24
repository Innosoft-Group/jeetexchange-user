import BetSlip from '@/components/BetSlip';
import OddButton from '@/components/OddButton';
import { calculateProfitLoss } from '@/helpers/booksetCalculation';
import { showToastMessage } from '@/helpers';
import { RootState } from '@/store';
import { resetBetDetails, setBetDetails, setBetPL } from '@/store/slices/betSlice';
import { RaceMarketData, RaceRunner } from '@/types/market';
import { formatNumber } from '@/utils';
import { useEffect, useMemo, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';

import { useNavigate, useParams } from 'react-router-dom';
import { useIsAuthenticated } from '@/hooks';
import BottomSheetModal from '@/components/common/BottomSheetModal';
import InnerOddButton from '@/components/InnerOddButton';
import { useMarketExposureData } from '@/hooks/useMarketExposureData';
import { useOneClickBet } from '@/hooks/useOneClickBet';

const RacingRow = ({
  data,
  marketStatus,
  marketData,
}: {
  data: RaceRunner;
  marketStatus: string;
  marketData: RaceMarketData;
}) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { game, eventId } = useParams();
  const isAuthenticated = useIsAuthenticated();

  const betDetails = useSelector((s: RootState) => s?.betPlace?.betDetails);
  const isBetting = useSelector((s: RootState) => s?.betPlace?.isBetting);
  const { isOneClickOn, placeOneClickBet } = useOneClickBet();
  // const exposure = getBooksetBySelectionId(data?.selectionId);
  const runnerStatus = data?.status?.toLowerCase();
  const marketStatusLower = marketStatus?.toLowerCase();
  const [selectionId, setSelectionId] = useState<number | null>(null);
  const getStatusLabel = () => {
    const runner = runnerStatus?.toLowerCase();
    const market = marketStatusLower;

    if (runner === 'ball running' || market === 'ball running') {
      return 'Ball Running';
    }

    if (runner === 'suspended' || market === 'suspended') {
      return 'Suspended';
    }

    if (runner === 'closed' || market === 'closed') {
      return 'Closed';
    }

    if (runner === 'removed') {
      return 'Removed';
    }

    return null;
  };

  const statusLabel = getStatusLabel();

  // const isBallRunning = runnerStatus === 'ball running' || marketStatusLower === 'ball running';
  const oddsConfig = [
    {
      betOn: 'BACK' as const,
      type: 'back' as const,
      odds: [
        { price: data?.backPrice3, size: data?.backSize3 },
        { price: data?.backPrice2, size: data?.backSize2 },
        { price: data?.backPrice1, size: data?.backSize1 },
      ],
    },
    {
      betOn: 'LAY' as const,
      type: 'lay' as const,
      odds: [
        { price: data?.layPrice1, size: data?.laySize1 },
        { price: data?.layPrice2, size: data?.laySize2 },
        { price: data?.layPrice3, size: data?.laySize3 },
      ],
    },
  ];

  const handleOddsClick = ({
    betOn,
    selectionId,
    runnerName,
    rate,
  }: {
    betOn: string;
    selectionId: string;
    runnerName: string;
    rate: number;
  }) => {
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }

    if (isBetting) {
      showToastMessage('info', 'Please wait for the current bet to finish placing');
      return;
    }

    const betPayload = {
      betOn,
      selectionId,
      runnerName,
      rate: rate,
      eventId: Number(eventId),
      marketId: marketData?.marketId,
      marketCategory: marketData?.marketType,
      marketName: marketData?.marketName,
      marketType: 'NORMAL',
      min: marketData?.minBetAmount,
      max: marketData?.maxBetAmount,
    };

    if (isOneClickOn) {
      placeOneClickBet(betPayload);
      return;
    }

    setSelectionId(Number(selectionId));
    dispatch(setBetDetails(betPayload));
  };
  const calculatedPL = useMemo(() => {
    if (!betDetails?.stake) return 0;

    return (
      calculateProfitLoss('NORMAL', betDetails, eventId, data.selectionId, marketData.marketId) ?? 0
    );
  }, [betDetails, marketData.marketType, eventId, selectionId, marketData.marketId]);
  useEffect(() => {
    if (Number(betDetails?.selectionId) === Number(selectionId) && calculatedPL) {
      dispatch(setBetPL(calculatedPL));
    }
  }, [betDetails, calculatedPL, selectionId, dispatch]);

  const { getBooksetBySelectionId } = useMarketExposureData(marketData.marketId);
  const exposure = getBooksetBySelectionId(data?.selectionId);
  const handleClose = () => {
    setSelectionId(null);
    dispatch(resetBetDetails());
  };
  return (
    <>
      <div className=" border-b md:last:border-b border-[#D9D9D9] dark:border-[#313131] py-1  ">
        <div className="flex justify-between items-center text-inplay-rowText font-semibold">
          {game === 'HorseRacing' ? (
            <div className="mx-2 text-[12px] text-black dark:text-white  break-words flex items-center gap-2">
              <div className="text-center">
                <div>{data?.meta?.CLOTH_NUMBER ?? '-'}</div>
                <div>({data?.meta?.STALL_DRAW ?? '-'})</div>
              </div>
              <img
                loading="lazy"
                className="size-5 sm:size-7 rounded-full bg-white/40 dark:bg-black/20"
                src={data?.meta?.RACECOLOR_PATH || '/images/race/jersey.png'}
                onError={(e) => {
                  e.currentTarget.onerror = null;
                  e.currentTarget.src = '/images/race/jersey.png';
                }}
                alt=""
              />
              <div>
                <span className="text-[14px] font-semibold  capitalize text-black dark:text-white">
                  {' '}
                  {data?.runnerName}
                </span>
                <div className="text-[8px] sm:text-[10px]  font-semibold  capitalize text-black dark:text-white">
                  J: {data?.meta?.JOCKEY_NAME ?? '-'} Age: {data?.meta?.AGE ?? '-'}
                </div>
              </div>
            </div>
          ) : (
            <div
              title={data.runnerName}
              className="text-xs text-black dark:text-white mx-2 capitalize"
            >
              {data.runnerName}
            </div>
          )}

          {/* Odds Section */}
          <div className="w-max md:min-w-[400px] flex gap-2  justify-center">
            <div className="relative flex items-center gap-2">
              {exposure != 0 && (
                <span
                  className={`2xl:text-[12px] text-[10px] font-semibold ${exposure >= 0 ? 'text-[#04a928]' : 'text-[#CE2C16]'}`}
                >
                  {formatNumber(exposure)}
                </span>
              )}

              <div className="relative flex items-center gap-0.5">
                {oddsConfig.map(({ betOn, type, odds }) => (
                  <div key={betOn} className="flex gap-0.5">
                    {odds.map((odd, index) => (
                      <InnerOddButton
                        key={index}
                        oddsCount={6}
                        className={
                          (type === 'back' && index !== 2) || (type === 'lay' && index !== 0)
                            ? 'max-lg:hidden'
                            : ''
                        }
                        onClick={() =>
                          handleOddsClick({
                            betOn,
                            selectionId: data?.selectionId,
                            runnerName: data?.runnerName,
                            rate: odd?.price ?? 0,
                          })
                        }
                        type={type}
                        price={odd.price || ''}
                        size={odd.size || ''}
                        position={type === 'back' ? odds.length - index : index + 1}
                      />
                    ))}
                  </div>
                ))}

                {statusLabel && (
                  <div className="absolute inset-0 bg-white/60 flex items-center justify-center z-10 rounded-[6px]">
                    <span className="text-[14px] font-bold px-3 py-1 text-[#CC0000]">
                      {statusLabel}
                    </span>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* DESKTOP BET SLIP - inline below row */}
      {Number(betDetails.selectionId) === Number(selectionId) &&
        Number(betDetails.marketId) === Number(marketData.marketId) && (
          <div className=" border-b border-primary-light">
            <BetSlip />
          </div>
        )}

      {/* MOBILE BET SLIP */}
      {/* <BottomSheetModal
        isOpen={
          Number(betDetails.selectionId) === Number(selectionId) &&
          Number(betDetails.marketId) === Number(marketData.marketId)
        }
        onClose={handleClose}
      >
        {Number(betDetails.selectionId) === Number(selectionId) &&
          Number(betDetails.marketId) === Number(marketData.marketId) && (
            <div className="block lg:hidden border-b border-primary-light">
              <BetSlip />
            </div>
          )}
      </BottomSheetModal> */}
    </>
  );
};

export default RacingRow;
