import MatchHeader from '../GameDetails/components/MatchHeader';
import { useParams } from 'react-router-dom';
import BettingContainer from '@/components/BettingContainer';
import { useState } from 'react';
import { useGetRaceDetailsQuery, useGetScorecardQuery } from '@/store/api/eventsApi';

import RacingDetails from './component/RacingDetails';
import Scorecard from '../GameDetails/components/Scorecard';
import { useIsAuthenticated, useIsDemoUser } from '@/hooks/redux';
import BackButton from '@/components/common/BackButton';
import useResponsiveHeights from '@/hooks/useResponsiveHeights';
import CurrentBets from '@/components/common/CurrentBets';

const RacingInside = () => {
  type CardType = 'scorecard' | 'livetv' | 'odds' | 'matchedBets';
  const { game, gameId, eventId } = useParams();
  const isDemoUser = useIsDemoUser();
  const isAuthenticated = useIsAuthenticated();
  const [openBetsCount, setOpenBetsCount] = useState<number>(0);
  const { data, isLoading } = useGetRaceDetailsQuery(
    { eventId: eventId! },
    {
      skip: !game || !eventId,
      pollingInterval: 1000,
    }
  );
  const { data: liveTvAndscore } = useGetScorecardQuery(Number(eventId), {
    skip: isDemoUser || !eventId || !isAuthenticated,
  });
  const liveTvUrl = liveTvAndscore?.liveTvUrl;
  const markets = data?.catalogue?.markets ?? [];
  const normalMarketsArr = Object.entries(markets ?? {}).flatMap(([_, items]) => items);

  // const MarketsData = normalMarketsArr.filter((market) => {
  //   const marketTime = new Date(market.marketStartTime).getTime();
  //   const gameTime = new Date(gameId).getTime();

  //   return Math.abs(marketTime - gameTime) < 60000; // 1 minute tolerance
  // });
  const MarketsData = gameId
    ? normalMarketsArr.filter((market) => market.marketId === gameId)
    : normalMarketsArr;

  const [activeMobileTab, setActiveMobileTab] = useState<CardType>('odds');
  const handleToggle = (key: CardType) => {
    setActiveMobileTab(key);
    setIframeHeight(DEFAULT_HEIGHT);
  };
  const { default: DEFAULT_HEIGHT, expanded: EXPANDED_HEIGHT } = useResponsiveHeights();

  const [iframeHeight, setIframeHeight] = useState<number>(DEFAULT_HEIGHT);
  return (
    <>
      {/* {isLoading && <Loading />} */}
      <div className="flex-1 flex flex-col max-sm:pb-[80px] mt-1 ">
        <div className=" flex flex-1 px-1 pb-10 text-white">
          <div className="flex-1">
            <div className="bg-innerBg flex-1 h-fit rounded-[36px]">
              <MatchHeader
                eventName={data?.catalogue?.eventName || '-'}
                // startTime={data?.catalogue?.startTime || '-'}
              />
              <div className="">
                <div className={activeMobileTab === 'matchedBets' ? '' : 'hidden'}>
                  <CurrentBets setOpenBetsCount={setOpenBetsCount} />
                </div>
                <div className={activeMobileTab === 'matchedBets' ? 'hidden' : ''}>
                  {MarketsData.length > 0 ? (
                    MarketsData.map((data) => {
                      return <RacingDetails key={data?.marketId} data={data} />;
                    })
                  ) : (
                    <div className="text-[16px] font-bold text-black dark:text-white text-center py-10">
                      No Data Available
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
          <BettingContainer liveScoreUrl={''} liveTvUrl={liveTvUrl} isLive={!isDemoUser} />
        </div>
      </div>
    </>
  );
};

export default RacingInside;
