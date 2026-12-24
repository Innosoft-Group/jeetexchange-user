import React, { useCallback, useMemo, useState } from 'react';
import LiveIcon from '@/assets/gif/live.gif';
import { useNavigate } from 'react-router-dom';
import { useIsAuthenticated } from '@/hooks';
import { formatMatchDateTime } from '@/utils';
import { SportName } from '@/types/market';
import OddButton from '@/components/OddButton';
type MatchTag = 'streaming' | 'fancy' | 'bookmaker' | 'premium';
type OddsType = 'back' | 'lay';
type Odds = {
  type: OddsType;
  id?: number;
  size?: number | string | null | undefined;
  price?: number | string | null | undefined;
};
type MatchDetails = {
  eventId: number;
  eventName: string;
  competitionName?: string;
  inplay: boolean;
  marketId: number | string;
  tags: MatchTag[];
  isBookmaker: string;
  isFancy: string;
  time?: Date | string;
  odds: Odds[];
  runners: { runnerName: string; odds: Odds[] }[];
};
interface OuterMarketRowProps {
  match: MatchDetails;
  sportName?: SportName;
}

const tagIcons: Record<MatchTag, string> = {
  streaming: '/images/badges/live.svg',
  fancy: '/images/badges/fancy.svg',
  bookmaker: '/images/badges/bookmaker.svg',
  premium: '/images/badges/premium.svg',
};

const oddsFallback: Odds[] = [
  { price: null, type: 'back' as OddsType, size: null },
  { price: null, type: 'lay' as OddsType, size: null },
];

const InplayRow: React.FC<OuterMarketRowProps> = ({ match, sportName = '' }) => {
  const [toggle, setToggle] = useState(false);
  const navigate = useNavigate();
  const isMobile = useMemo(() => {
    return window.innerWidth < 668;
  }, []);
  const isAuthenticated = useIsAuthenticated();
  const {
    eventName,
    competitionName,
    inplay,
    tags,
    time = '',
    odds,
    eventId,
    runners,
    marketId,
    isFancy,
    isBookmaker,
  } = match;

  const handleNavigate = useCallback(() => {
    // if (!isAuthenticated) {
    //   navigate('/login');
    //   return;
    // }
    navigate(`/sports/${sportName}/market-details/${eventId}`);
  }, [navigate, sportName, eventId]);

  const handleToggle = useCallback((e: React.MouseEvent) => {
    e.stopPropagation();
    setToggle((prev) => !prev);
  }, []);

  const allOdds = useMemo(() => {
    if (!Array.isArray(runners)) {
      return Array.from({ length: 3 }, () => oddsFallback).flat();
    }

    return [0, 2, 1].flatMap((index) => runners[index]?.odds ?? oddsFallback);
  }, [runners, oddsFallback]);

  const isLive = useMemo(() => Date.now() >= new Date(time).getTime(), [time]);

  const badges = useMemo(
    () => (isLive && !tags.includes('streaming') ? ([...tags, 'streaming'] as MatchTag[]) : tags),
    [isLive, tags]
  );

  const showLiveIndicator = inplay;
  const hideOdds = competitionName?.trim() === eventName?.trim();
  const chunkArray = <T,>(arr: T[], size: number): T[][] => {
    const result: T[][] = [];
    for (let i = 0; i < arr.length; i += size) {
      result.push(arr.slice(i, i + size));
    }
    return result;
  };
  let OddsCound = isMobile ? 1 : 2;
  const groupedOdds = chunkArray(allOdds, OddsCound);

  return (
    <div
      className=" w-full bg-inplay-rowBg md:bg-inplay-rowBg flex max-md:gap-2 lg:items-center justify-between max-md:flex-col border-b border-border-color py-0.5 cursor-pointer"
      onClick={handleNavigate}
    >
      <div className="flex flex-1 px-0 md:px-1 w-full md:w-[68%]">
        {/* LEFT – Match info */}
        <div className="w-full">
          <div className="flex items-center gap-1 flex-1 min-w-0 overflow-hidden">
            {/* LIVE tag */}
            {showLiveIndicator ? (
              <div className="bg-[#CA1616] rounded-[5px] md:rounded text-[10px] leading-none text-white font-semibold py-1 px-0.5 shrink-0 ml-0.5 md:ml-0">
                Live
              </div>
            ) : (
              <div className="text-[14px] font-bold text-eventText hidden md:flex shrink-0">
                <span>{formatMatchDateTime(time)}</span>
                <span className="ml-1.5">|</span>
              </div>
            )}

            <div className="min-w-0 overflow-hidden">
              <span className="block truncate text-[12px] md:text-[14px] font-bold text-eventText">
                {eventName}
              </span>
            </div>
          </div>
          <div className=" flex md:hidden items-center gap-1 mt-1.5 px-1.5">
            <img src="/images/watch.png" className="w-4" alt="" />
            <span className="text-[12px] ">{formatMatchDateTime(time)}</span>
            <span className="mx-0.5 text-[12px] ">|</span>
            <span className="text-[12px] ">{competitionName}</span>
          </div>
        </div>

        {/* Small round tags */}
        <div className="flex mr-5 ">
          {isBookmaker && (
            <img src="/images/match-icon/bm-icon1.svg" alt="BM" className="mr-[2px] h-[22px]" />
          )}
          {isFancy && (
            <img
              src="/images/match-icon/fancy-icon1.svg"
              alt="Fancy"
              className="mr-[2px] h-[22px]"
            />
          )}
          {showLiveIndicator && (
            <img src="/images/match-icon/tv-icon1.svg" alt="TV" className="h-[22px]" />
          )}
        </div>
      </div>

      {/* RIGHT – Buttons / Odds */}
      <div className="flex w-full md:w-[32%] gap-0.5">
        {groupedOdds.map((group, groupIndex) => (
          <div key={groupIndex} className="flex flex-1 w-full items-center gap-0.5">
            {group.map((odd, index) => (
              <OddButton
                key={index}
                price={hideOdds ? undefined : odd.price}
                type={odd.type}
                // size={odd.size}
              />
            ))}
          </div>
        ))}
      </div>
    </div>
  );
};

const areArraysEqual = <T,>(a: T[], b: T[]): boolean => {
  if (a.length !== b.length) return false;
  return a.every((item, index) => item === b[index]);
};

const areOddsEqual = (a: Odds[], b: Odds[]): boolean => {
  if (a.length !== b.length) return false;
  return a.every((odd, i) => odd.price === b[i]?.price && odd.type === b[i]?.type);
};

const areRunnersEqual = (
  a: { runnerName: string; odds: Odds[] }[],
  b: { runnerName: string; odds: Odds[] }[]
): boolean => {
  if (a?.length !== b?.length) return false;
  return a?.every(
    (runner, i) => runner?.runnerName === b[i]?.runnerName && areOddsEqual(runner?.odds, b[i]?.odds)
  );
};
export default React.memo(InplayRow, (prevProps, nextProps) => {
  return (
    prevProps.sportName === nextProps.sportName &&
    prevProps.match.eventId === nextProps.match.eventId &&
    prevProps.match?.eventName === nextProps.match?.eventName &&
    prevProps.match.inplay === nextProps.match.inplay &&
    prevProps.match.marketId === nextProps.match.marketId &&
    prevProps.match.time === nextProps.match.time &&
    areArraysEqual(prevProps.match.tags, nextProps.match.tags) &&
    areOddsEqual(prevProps.match.odds, nextProps.match.odds) &&
    areRunnersEqual(prevProps.match.runners, nextProps.match.runners)
  );
});
