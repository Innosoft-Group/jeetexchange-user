import { useGetCatalogueByEventIdQuery } from '@/apis/catalogueApi';
import { formatRunners, getOrderedMarkets } from '@/helpers';
import { useIsAuthenticated, useIsDemoUser } from '@/hooks/redux';
import { useGetScorecardQuery } from '@/store/api/eventsApi';
import { FancyMarket, Runner } from '@/types/market';
import { useEffect, useMemo, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';

export const marketTypes = ['match odds', 'bookmaker', 'mini bookmaker', 'over/under', 'set'];

export type SessionMarketGroup = {
  categoryName: string;
  markets: Array<FancyMarket & { runners: Runner[] }>;
};
const useCatalogData = (sportName?: string) => {
  const navigate = useNavigate();
  const { eventId } = useParams();
  const [pollingInterval, setPollingInterval] = useState(1000);
  const isDemoUser = useIsDemoUser();
  const isAuthenticated = useIsAuthenticated();

  const { data: liveTvAndscore } = useGetScorecardQuery(Number(eventId), {
    skip: !eventId || isDemoUser || !isAuthenticated,
  });
  const { data, isLoading: isLoadingEventDetails } = useGetCatalogueByEventIdQuery(
    { eventId: Number(eventId) },
    { pollingInterval }
  );

  // Catalogue fields
  const {
    startTime,
    inplay,
    eventName,
    competitionName,
    markets = [],
    status,
  } = data?.catalogue ?? {};

  // Market ordering
  const allMarkets = getOrderedMarkets(markets, marketTypes);

  // NORMAL MARKETS
  const mapMarketData = useMemo(() => {
    return (
      allMarkets?.map((m) => {
        return {
          eventId: m.eventId,
          marketId: m.marketId,
          marketName: m.marketName,
          marketType: m.marketType,
          marketStartTime: m.marketStartTime,
          marketStatus: m.status,
          runners: formatRunners(m),
          min: m?.minBetAmount,
          max: m?.maxBetAmount,
          minRate: m.minRate,
          maxRate: m.maxRate,
        };
      }) || []
    );
  }, [allMarkets]);

  const sessionMarketGroups = useMemo<SessionMarketGroup[]>(() => {
    const fancyMarkets = data?.catalogue?.fancyMarkets as Record<string, FancyMarket[]> | undefined;

    return Object.entries(fancyMarkets ?? {}).map(([categoryName, markets]) => ({
      categoryName,
      markets: [...(markets ?? [])]
        .sort((a, b) => (a.sortPriority ?? 0) - (b.sortPriority ?? 0))
        .map((m) => ({
          ...m,
          runners: formatRunners(m),
        })),
    }));
  }, [data]);

  const sessionMarketsCount = useMemo(
    () => sessionMarketGroups.reduce((count, group) => count + group.markets.length, 0),
    [sessionMarketGroups]
  );

  useEffect(() => {
    setPollingInterval(inplay ? 1000 : 2000);
  }, [inplay]);

  const liveScoreUrl = liveTvAndscore?.scorecardUrl;
  const liveTvUrl = liveTvAndscore?.liveTvUrl;

  useEffect(() => {
    if (status?.toLowerCase() === 'closed') {
      setTimeout(() => {
        navigate('/bet-history');
      }, 1000);
    }
  }, [status]);

  return {
    isLoadingEventDetails,
    liveScoreUrl,
    liveTvUrl,
    startTime,
    eventName,
    competitionName,
    mapMarketData,
    sessionMarketGroups,
    sessionMarketsCount,
    inplay,
  };
};

export default useCatalogData;
