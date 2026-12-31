import { useMemo } from 'react';
import { useSelector } from 'react-redux';
import { useParams } from 'react-router-dom';
import { RootState } from '@/store';
import { useGetBetHistoryQuery } from '@/store/api/betReportApi';
import { getNumberExposure, getOddEvenExposure, OpenBet } from '@/helpers/extraMarketExposure';
import { Market } from '@/types/market';
import { useIsAuthenticated } from './redux';

/**
 * Exposure for number ("cricketcasino") and odd/even markets, or null for any other market.
 *
 * The bookset API only stores the maximum loss of these markets, not the P/L of each
 * result, so it is worked out here from the user's open bets plus the bet in the slip.
 */
export const useExtraMarketExposure = (
  marketData: Market,
  selectionId?: string | number
): number | null => {
  const { eventId } = useParams();
  const isAuthenticated = useIsAuthenticated();
  const betDetails = useSelector((s: RootState) => s.betPlace.betDetails);

  const gameType = marketData?.gameType?.toLowerCase();
  const isOddEven = gameType === 'oddeven';
  const isExtraMarket = isOddEven || gameType === 'cricketcasino';
  const marketId = String(marketData?.marketId);

  const { data } = useGetBetHistoryQuery(
    { betTime: 'CURRENT', eventId, page: 1, limit: 1000 },
    { skip: !isExtraMarket || !isAuthenticated || !eventId }
  );

  return useMemo(() => {
    if (!isExtraMarket) return null;

    const bets: OpenBet[] = (data?.bets ?? [])
      .filter((bet) => String(bet.marketId) === marketId)
      .map((bet) => ({ ...bet, stake: bet.amount }));

    if (String(betDetails?.marketId) === marketId && Number(betDetails?.stake)) {
      bets.push({
        selectionId: betDetails.selectionId,
        selection: betDetails.runnerName,
        betOn: betDetails.betOn,
        odds: betDetails.rate,
        stake: betDetails.stake,
      });
    }

    return isOddEven ? getOddEvenExposure(bets) : getNumberExposure(bets, selectionId);
  }, [data, betDetails, isExtraMarket, isOddEven, marketId, selectionId]);
};
