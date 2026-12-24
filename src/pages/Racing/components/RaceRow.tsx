import { useIsAuthenticated } from '@/hooks';
import { formatHourMinute } from '@/lib/utils';
import { RaceFixture } from '@/store/api/eventsApi';
import { isLiveRace } from '@/utils';
import { useMemo } from 'react';
import { useNavigate } from 'react-router-dom';

type Props = {
  data: RaceFixture;
  path: string | undefined;
};
export default function RaceRow({ data, path }: Props) {
  const navigate = useNavigate();
  const RACE_DURATION = 10 * 60 * 1000; // 10 mins
  const isAuthenticated = useIsAuthenticated();
  const isMobile = useMemo(() => {
    return window.innerWidth < 668;
  }, []);
  const { name, markets } = data;
  const sortedUpcomingMarkets = useMemo(() => {
    const now = new Date();

    const filtered = (markets ?? []).filter((race) => {
      const name = race?.name?.toLowerCase() || '';
      return !name.includes('to be placed');
    });

    const sorted = [...filtered].sort(
      (a, b) => new Date(a.startTime).getTime() - new Date(b.startTime).getTime()
    );

    const upcoming = sorted.filter((race) => {
      const start = new Date(race.startTime).getTime();
      return start + RACE_DURATION >= now.getTime();
    });

    return upcoming.length > 0 ? upcoming : sorted.slice(-4);
  }, [markets]);

  const displayMarket = useMemo(() => {
    return isMobile ? sortedUpcomingMarkets.slice(0, 4) : sortedUpcomingMarkets.slice(0, 8);
  }, [isMobile, sortedUpcomingMarkets]);

  const hasLive = displayMarket.some((race) => isLiveRace(race.startTime));

  return (
    <div className="relative w-full sm:w-[300px] bg-white dark:bg-transparent border border-[#E0E0E0] dark:border-[#313131] rounded-[10px] p-3 shadow-[0_0_1rem_#e3e3e31a]">
      {hasLive && (
        <div className="absolute top-1 right-1 bg-[#CA1616] rounded-[5px] md:rounded text-[10px] leading-none text-white font-semibold py-1 px-0.5 shrink-0 ml-0.5 md:ml-0">
          Live
        </div>
      )}
      <div className="text-black dark:text-white font-bold text-[14px] mb-2 capitalize">{name}</div>
      <div className="flex flex-wrap justify-center gap-2">
        {displayMarket?.map((race, index) => {
          const live = isLiveRace(race.startTime);
          return (
            <button
              key={index}
              className={`min-w-[52px] h-[28px] px-2 rounded-[6px] text-[12px] transition-all
                ${live ? 'bg-[#FBAC40] text-black' : 'bg-[#B4C1CD] text-black  hover:bg-[#bdbdbd]'}`}
              onClick={() => {
                if (!isAuthenticated) {
                  navigate('/login');
                  return;
                }
                navigate(`/details/${data.sport}/${data.id}/${race.externalId}`);
              }}
            >
              {formatHourMinute(race.startTime)}
            </button>
          );
        })}
      </div>
    </div>
  );
}
