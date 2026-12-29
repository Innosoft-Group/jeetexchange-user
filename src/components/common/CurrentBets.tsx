import { useIsAuthenticated } from '@/hooks';
import { ProfitLossItem, useGetBetHistoryQuery } from '@/store/api/betReportApi';
import { cn, getApiDate } from '@/utils';
import { Icons } from '@/utils/Icons';
import React, { useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';

type Props = {
  setOpenBetsCount?: (value: number) => void;
};

const CurrentBets = ({ setOpenBetsCount }: Props) => {
  const { eventId } = useParams();
  const navigate = useNavigate();
  const startDate = React.useMemo(() => getApiDate(1, 'days', 'start'), []);
  const endDate = React.useMemo(() => getApiDate(0, 'days', 'end'), []);

  const isAuthenticated = useIsAuthenticated();
  const { data: betHistory, isLoading: betHistoryLoader } = useGetBetHistoryQuery(
    {
      page: 1,
      limit: 10,
      betTime: 'CURRENT',
      eventId: eventId,
      fromDate: startDate,
      toDate: endDate,
    },
    {
      skip: !isAuthenticated,
    }
  );

  const bets = betHistory?.bets ?? [];
  // ProfitLossItem
  const sportRouteMap: Record<string, string> = {
    Cricket: 'cricket',
    // Soccer: 'football',
    // Tennis: 'tennis',
  };

  const handleClick = (data: ProfitLossItem) => {
    const { eventId, sport } = data;

    const sportRoute = sportRouteMap[sport];

    // Only navigate if sport is allowed
    if (!sportRoute) return;

    navigate(`/sports/${sportRoute}/market-details/${eventId}`);
  };

  useEffect(() => {
    setOpenBetsCount && setOpenBetsCount(bets?.length ?? 0);
  }, [bets]);
  return (
    <div className="text-sm space-y-2 xl:sticky xl:top-24 xl:max-h-[calc(100vh-6rem)] xl:overflow-y-auto">
      {/* Body */}
      <div className="space-y-0.5 mt-1.5">
        {betHistoryLoader ? (
          <div className="flex items-center justify-center gap-x-3 mt-4">
            <Icons.loader className="h-5 w-5 animate-spin" />
            <span>Loading...</span>
          </div>
        ) : Array.isArray(bets) && bets.length > 0 ? (
          bets.map((bet, idx) => {
            const { marketName, selection, odds, amount } = bet ?? {};

            return (
              <div
                key={idx}
                onClick={() => handleClick(bet)}
                className={cn(
                  'rounded-[5px] overflow-hidden border border-[#d8d8d8] cursor-pointer',
                  bet?.betOn?.toLowerCase() === 'back' ? 'bg-[#72BBEF]' : 'bg-[#FAA9BA]'
                )}
              >
                {/* Header */}
                <div
                  className={cn(
                    'flex items-center justify-between px-1 py-1 font-bold text-[12px] text-black',
                    bet?.betOn?.toLowerCase() === 'back' ? 'bg-[#5EAEE6]' : 'bg-[#EF91A8]'
                  )}
                >
                  <span>{bet?.betOn}</span>
                  <span className="text-[12px]">
                    {bet.placedAt
                      ? new Date(bet.placedAt).toLocaleString('en-GB', {
                          day: '2-digit',
                          month: '2-digit',
                          year: '2-digit',
                          hour: '2-digit',
                          minute: '2-digit',
                          second: '2-digit',
                          hour12: false,
                        })
                      : ''}
                  </span>
                </div>

                {/* Body */}
                <div
                  className={` p-[5px] ${bet?.betOn?.toLowerCase() === 'back' ? 'bg-[#D7E8F4]' : 'bg-[#F6E6EA]'}`}
                >
                  <div className="grid grid-cols-[1fr_60px_60px] text-[10px] text-[#404040] ">
                    <span>Market Name | Runner</span>
                    <span className="text-center">Odds</span>
                    <span className="text-right">Stakes</span>
                  </div>

                  <div className="grid grid-cols-[1fr_60px_60px] items-start font-bold text-[12px] text-[#4E4E4E]">
                    <div className="leading-4 break-words ">
                      {marketName} | {selection}
                    </div>

                    <div className="text-center">{odds}</div>

                    <div className="text-right">{amount}</div>
                  </div>
                </div>
              </div>
            );
          })
        ) : (
          <p className="text-center text-gray-500 dark:text-white  my-4 text-[16px]">
            No open bets
          </p>
        )}
      </div>
    </div>
  );
};

export default CurrentBets;
