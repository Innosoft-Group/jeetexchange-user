import { Loader2 } from 'lucide-react';
import { memo, useEffect, useRef } from 'react';
import HorseRaceRow from './components/RaceRow';
import { useParams } from 'react-router-dom';
import { RaceFixture, useGetRacesQuery } from '@/store/api/eventsApi';

import { extractCountryCodes, filterFixturesByCountry } from '@/utils';
import Banner from '../Sports/components/Banner';

const MemoizedHorseRaceRow = memo(HorseRaceRow);

const SPORT_LABELS: Record<string, string> = {
  HorseRacing: 'Horse Racing',
  Greyhound: 'Grey Hound',
};

const Racing = () => {
  const { sportName, competitionId } = useParams<{
    sportName: 'Greyhound' | 'HorseRacing';
    competitionId: string;
  }>();

  const userTriggeredRef = useRef(false);
  const prevSportRef = useRef<string | undefined>(sportName);

  useEffect(() => {
    if (prevSportRef.current !== sportName) {
      userTriggeredRef.current = true;
      prevSportRef.current = sportName;
    }
  }, [sportName]);

  const {
    data: matchesData,
    isLoading: isFixtureLoading,
    isFetching,
  } = useGetRacesQuery(
    {
      sportName: sportName,
      seriesId: competitionId,
    },
    { pollingInterval: 10000 }
  );

  const RacingRows =
    matchesData?.fixture?.filter(
      (item): item is RaceFixture =>
        item &&
        item?.markets?.length > 0 &&
        !item.markets?.some((market) => market?.name?.toLowerCase() === 'forecast')
    ) || [];

  const countryCodes = extractCountryCodes(RacingRows);

  const showLoader = isFixtureLoading || (userTriggeredRef.current && isFetching);

  useEffect(() => {
    if (!isFetching) {
      userTriggeredRef.current = false;
    }
  }, [isFetching]);

  const bannerImage =
    sportName === 'HorseRacing'
      ? '/images/sports-image/horse.webp'
      : '/images/sports-image/greyhound.webp';

  return (
    <div className="w-full md:p-1 md:pt-0 flex flex-col md:pb-[80px] ">
      <Banner image={bannerImage} />

      <div className="flex-1">
        {showLoader ? (
          <div className="flex justify-center items-center gap-x-1 py-8 text-black dark:text-white">
            <Loader2 className="mr-2 h-5 w-5 animate-spin" />
            Loading events...
          </div>
        ) : (
          <div className="bg-white dark:bg-darkPanelBg  overflow-hidden">
            <div className="bg-[#fbac40] px-3 h-[30px] flex items-center text-[14px] font-bold text-black dark:text-white">
              {SPORT_LABELS[sportName ?? ''] ?? sportName}
            </div>
            <div className="p-3 space-y-4">
              {RacingRows.length === 0 ? (
                <div className="flex items-center justify-center py-8">
                  <span className="text-[16px] font-bold text-black dark:text-white">
                    No Active Events Found
                  </span>
                </div>
              ) : (
                countryCodes.map((code) => (
                  <div key={code}>
                    <div className="flex items-center gap-1.5 text-[14px] font-bold text-black dark:text-white mb-2">
                      <span>→</span>
                      <span>{code}</span>
                    </div>
                    <div className="flex flex-wrap gap-3">
                      {filterFixturesByCountry(RacingRows, code).map((race) => (
                        <MemoizedHorseRaceRow key={race.id} data={race} path={sportName} />
                      ))}
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Racing;
