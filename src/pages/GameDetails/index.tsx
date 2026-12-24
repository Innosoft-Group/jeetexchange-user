import React from 'react';
import MatchHeader from './components/MatchHeader';
import useCatalogData from './Hooks/useCatalogData';
import MarketPanel from './components/MarketPanel';
import InnerMarketRow from './components/InnerMarketRow';
import { Runner } from '@/types/market';
import { Icons } from '@/utils/Icons';
import { useEffect, useState } from 'react';
import { useIsAuthenticated, useIsDemoUser } from '@/hooks/redux';
import CurrentBets from '@/components/common/CurrentBets';
import BettingContainer from '@/components/BettingContainer';
import BetSlip from '@/components/BetSlip';
import { useSelector } from 'react-redux';
import { RootState } from '@/store';
import LoaderTwo from '@/components/common/LoaderTwo';
import LiveScoreCard from './components/LiveScoreCard';
import CustomLiveScoreCard from './components/CustomLiveScoreCard';
import { getFancyMarketDisplayConfig } from '@/utils/fancyMarketConfig';

type Props = {
  sportName?: string;
};
type CardType = 'scorecard' | 'livetv' | 'odds' | 'matchedBets';
function GameDetails({ sportName }: Props) {
  const isDemoUser = useIsDemoUser();
  const isAuthenticated = useIsAuthenticated();
  const {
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
  } = useCatalogData(sportName);
  const betDetails = useSelector((s: RootState) => s.betPlace.betDetails);
  const [openBetsCount, setOpenBetsCount] = useState<number>(0);
  const [activeMobileTab, setActiveMobileTab] = useState<CardType>('odds');
  const [collapsedSessionGroups, setCollapsedSessionGroups] = useState<Record<string, boolean>>({});
  const [showNoMarkets, setShowNoMarkets] = useState(false);
  const [showTv, setShowTV] = useState(false);

  const toggleSessionGroup = (categoryName: string) => {
    setCollapsedSessionGroups((prev) => ({ ...prev, [categoryName]: !prev[categoryName] }));
  };

  const handleToggle = (key: CardType) => {
    setActiveMobileTab(key);
  };

  useEffect(() => {
    if (!isAuthenticated && activeMobileTab === 'livetv') {
      setActiveMobileTab('odds');
    }
  }, [isAuthenticated, activeMobileTab]);

  const marketsCount = mapMarketData?.length ?? 0;

  useEffect(() => {
    const hasNoMarkets = marketsCount === 0 && sessionMarketsCount === 0;
    if (hasNoMarkets && !isLoadingEventDetails) {
      setShowNoMarkets(false);
      const timer = setTimeout(() => setShowNoMarkets(true), 3000);
      return () => clearTimeout(timer);
    }
    setShowNoMarkets(false);
    return undefined;
  }, [marketsCount, sessionMarketsCount, isLoadingEventDetails]);
  return (
    <>
      {/* {isLoadingEventDetails && <Loading />} */}
      <div className="flex-1 flex flex-col md:pb-[80px]   mb-1 ">
        <div className=" flex flex-1 px-1 bg-white dark:bg-black">
          <div className="flex-1 min-w-0 dark:bg-darkPanelBg">
            <div className="bg-innerBg flex-1 h-fit rounded-[36px]">
              <MatchHeader eventName={eventName} startTime={startTime} />
              <div className="hidden lg:block">
                {!isDemoUser && inplay && liveScoreUrl && (
                  <LiveScoreCard liveScoreUrl={liveScoreUrl} className="" />
                )}
              </div>

              <div
                style={{ background: 'linear-gradient(#fec733, #fbac40)' }}
                className="flex lg:hidden justify-between items-center px-1 h-[30px] text-[14px] font-bold text-black dark:text-white"
              >
                <span>Live Tv</span>

                <button
                  onClick={() => {
                    setShowTV((prev) => !prev);
                  }}
                  className={`relative inline-flex h-5 w-10 items-center rounded-full transition-colors duration-300 ${
                    showTv ? 'bg-green-500' : 'bg-gray-400'
                  }`}
                >
                  <span
                    className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform duration-300 ${
                      showTv ? 'translate-x-5' : 'translate-x-0.5'
                    }`}
                  />
                </button>
              </div>

              {showTv && liveTvUrl && (
                <div className="aspect-video border border-white">
                  <iframe src={liveTvUrl} className="bg-black w-full h-full" allowFullScreen />
                </div>
              )}
              <div className="lg:hidden">
                {!isDemoUser && inplay && liveScoreUrl && (
                  <LiveScoreCard liveScoreUrl={liveScoreUrl} className="" />
                )}
              </div>

              {/* Market / Open Bets / Live TV tab */}
              <div className="flex lg:hidden bg-[#1F2C38]  p-1 gap-1">
                <button
                  onClick={() => handleToggle('odds')}
                  className={`flex-1 py-1.5 text-sm font-bold rounded-[10px] transition-colors text-white ${
                    activeMobileTab === 'odds' ? 'bg-[#FEC733] ' : ''
                  }`}
                >
                  Market
                </button>
                <button
                  onClick={() => handleToggle('matchedBets')}
                  className={`flex-1 py-1.5 text-sm font-bold rounded-[10px] transition-colors text-white ${
                    activeMobileTab === 'matchedBets' ? 'bg-[#FEC733] ' : ''
                  }`}
                >
                  Open Bets ({openBetsCount})
                </button>
              </div>

              <div className="">
                <div className={activeMobileTab === 'matchedBets' ? 'mb-2' : 'hidden'}>
                  <div
                    style={{ background: 'linear-gradient(#fec733, #fbac40)' }}
                    className="flex justify-between items-center  px-1 h-[30px] text-[12px] font-bold text-black dark:text-white"
                  >
                    Matched Bets
                  </div>
                  <CurrentBets setOpenBetsCount={setOpenBetsCount} />
                </div>
                <div>
                  {(mapMarketData?.length ?? 0) === 0 && sessionMarketsCount === 0 ? (
                    showNoMarkets ? (
                      <p className="text-[16px] font-bold text-black dark:text-white text-center py-10">
                        No markets available
                      </p>
                    ) : (
                      <LoaderTwo text="Loading markets..." className="py-10" />
                    )
                  ) : (
                    <>
                      {mapMarketData?.map((market, idx) => (
                        <React.Fragment key={idx}>
                          <MarketPanel
                            marketName={market?.marketName || ''}
                            marketData={market}
                            runnersData={market?.runners || []}
                            variation="primary"
                            min={market.min}
                            max={market.max}
                            marketCategory={'NORMAL'}
                            eventName={eventName}
                            competitionName={competitionName}
                          />
                          {!(
                            (market?.runners?.length ?? 0) > 2 &&
                            competitionName?.trim() === eventName?.trim()
                          ) &&
                            betDetails?.selectionId &&
                            betDetails?.marketId === market.marketId && (
                              <div className="pt-2 pb-4 md:px-1">
                                <BetSlip />
                              </div>
                            )}
                        </React.Fragment>
                      ))}

                      {sessionMarketGroups.map((group) => {
                        if (group.markets.length === 0) return null;
                        const isExpanded = !collapsedSessionGroups[group.categoryName];
                        const displayConfig = getFancyMarketDisplayConfig(
                          group.markets[0]?.gameType
                        );
                        return (
                          <div
                            key={group.categoryName}
                            className="border md:border-0  border-primary-light bg-primary/10 rounded-lg"
                          >
                            <div className=" ">
                              <div
                                style={{ background: 'linear-gradient(#fec733, #fbac40)' }}
                                className="flex justify-between items-center  px-1 h-[30px]"
                              >
                                <div className="flex gap-2 items-center">
                                  <div className="text-[12px] md:text-[14px] font-bold  uppercase text-black dark:text-white">
                                    {group.categoryName}
                                  </div>
                                </div>

                                <div
                                  className="text-[10px] text-black cursor-pointer transition-transform duration-200"
                                  style={{
                                    transform: isExpanded ? 'rotate(0deg)' : 'rotate(-90deg)',
                                  }}
                                  onClick={() => toggleSessionGroup(group.categoryName)}
                                >
                                  <Icons.arrowDown />
                                </div>
                              </div>
                              {isExpanded && displayConfig.sides.length > 1 && (
                                <div className="text-sm flex items-center justify-between p-0.5 border-b border-[#D9D9D9] dark:border-[#313131]">
                                  <div></div>
                                  <div className="flex justify-center items-center gap-0.5 w-max md:w-full md:max-w-[400px] text-black">
                                    {displayConfig.sides.map((side) => (
                                      <span
                                        key={side.label}
                                        className="w-[65px] text-center text-[10px] font-bold rounded-t-[5px]"
                                        style={{
                                          backgroundColor:
                                            side.side === 'lay' ? '#FAA9BA' : '#72BBEF',
                                        }}
                                      >
                                        {side.label}
                                      </span>
                                    ))}
                                  </div>
                                </div>
                              )}
                            </div>
                            {isExpanded && (
                              <div className="space-y-1">
                                {group.markets.map((market, idx) => {
                                  const runners = market.runners?.[0];
                                  return (
                                    <React.Fragment key={idx}>
                                      <InnerMarketRow
                                        marketCategory={'FANCY'}
                                        marketData={market}
                                        runnersData={runners ?? ({} as Runner)}
                                        reverseOddsOrder={
                                          market?.gameType?.toLowerCase() !== 'oddeven'
                                        }
                                        min={market?.minBetAmount}
                                        max={market?.maxBetAmount}
                                      />
                                      {betDetails?.selectionId &&
                                        betDetails?.marketId === market.marketId &&
                                        betDetails?.selectionId === runners?.selectionId && (
                                          <div className="pt-2 pb-2 px-1">
                                            <BetSlip />
                                          </div>
                                        )}
                                    </React.Fragment>
                                  );
                                })}
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </>
                  )}
                </div>
              </div>
            </div>
          </div>
          <BettingContainer
            liveScoreUrl={liveScoreUrl}
            liveTvUrl={liveTvUrl}
            isLive={(inplay && !isDemoUser) || false}
          />
        </div>
      </div>{' '}
    </>
  );
}

export default GameDetails;
