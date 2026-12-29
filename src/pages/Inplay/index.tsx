// Inplay.tsx
import React, { useState } from 'react';
import NotificationBar from './components/NotificationBar';
import SportsFilterBar from './components/SportsFilterBar';
import { useFixtureData } from './Hooks/useFixtureData';
import CricketFixture from './components/CricketFixture';
import RaceRow from '@/pages/Racing/components/RaceRow';
import SportsNameHeader from '@/components/common/SportsNameHeader';
import { Loader2 } from 'lucide-react';
import { Icons } from '@/utils/Icons';
import { SportName } from '@/types/market';
import Banner from '../Sports/components/Banner';
import { useGetRacesQuery } from '@/store/api/eventsApi';
import SportBanner from '../Sports/components/SportBanner';

interface AllSportsProps {
  sportName?: string;
}
const Inplay: React.FC<AllSportsProps> = ({ sportName }) => {
  const {
    // activeTab,
    // setActiveTab,
    debouncedSearch,
    isLoading,
    isInplay,
    allEvents,
    cricketEvents,
    footballEvents,
    tennisEvents,
    dummySearchTerm,
    setDummySearchTerm,
    setSearchTerm,
  } = useFixtureData(sportName);

  // Racing is hidden for now. Restore with: const showRacing = !sportName;
  const showRacing = false;

  const { data: horseData, isLoading: horseLoading } = useGetRacesQuery(
    { sportName: 'HorseRacing', inplay: true },
    { skip: !showRacing, pollingInterval: 10000 }
  );

  const { data: greyhoundData, isLoading: greyhoundLoading } = useGetRacesQuery(
    { sportName: 'Greyhound', inplay: true },
    { skip: !showRacing, pollingInterval: 10000 }
  );

  const horseRows = (horseData?.fixture ?? []).filter(
    (item) =>
      item?.markets?.length > 0 && !item.markets.some((m) => m?.name?.toLowerCase() === 'forecast')
  );

  const greyhoundRows = (greyhoundData?.fixture ?? []).filter(
    (item) =>
      item?.markets?.length > 0 && !item.markets.some((m) => m?.name?.toLowerCase() === 'forecast')
  );

  // Only cricket is listed for now, so other sports must not count as content.
  // const hasAnyContent = allEvents.length > 0 || horseRows.length > 0 || greyhoundRows.length > 0;
  const hasAnyContent = cricketEvents.length > 0 || horseRows.length > 0 || greyhoundRows.length > 0;

  const allLoading = isLoading && (!showRacing || (horseLoading && greyhoundLoading));

  const bannerImage =
    sportName === 'Cricket'
      ? '/images/sports-image/cricket.webp'
      : sportName === 'Football'
        ? '/images/sports-image/soccer.webp'
        : sportName === 'Tennis'
          ? '/images/sports-image/tennis.webp'
          : '/images/inplay/inplay.webp';

  return (
    <div className="w-full lg:p-1 lg:pt-0  flex flex-col md:pb-[80px]  ">
      {/* <Banner image={bannerImage} /> */}
      <SportBanner />

      <div className="dark:bg-darkPanelBg min-h-[60vh] lg:min-h-[50vh] flex-1">
        {allLoading ? (
          <div className="flex justify-center items-center gap-x-1 py-8 text-black dark:text-white">
            <Loader2 className="mr-2 h-5 w-5 animate-spin " />
            Loading events...
          </div>
        ) : !hasAnyContent ? (
          <div className="text-[16px] font-bold text-black dark:text-white text-center py-10">
            No events Found
          </div>
        ) : (
          <div className="space-y-1 bg-innerBg rounded-[20px]">
            <>
              {(!sportName || sportName === 'Cricket') && (
                <CricketFixture matches={cricketEvents} sportName="cricket" />
              )}
              {/* {(!sportName || sportName === 'Football') && (
                <CricketFixture matches={footballEvents} sportName="football" />
              )}
              {(!sportName || sportName === 'Tennis') && (
                <CricketFixture matches={tennisEvents} sportName="tennis" />
              )} */}
              {/* {showRacing && (
                <>
                  <SportsNameHeader sportName="HorseRacing" showColumns={false} />
                  {horseLoading ? (
                    <div className="flex justify-center items-center gap-x-1 py-4 text-black dark:text-white">
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Loading events...
                    </div>
                  ) : horseRows.length === 0 ? (
                    <div className="flex items-center justify-center py-8">
                      <span className="text-[16px] font-bold text-black dark:text-white">
                        No Active Events Found
                      </span>
                    </div>
                  ) : (
                    horseRows.map((race) => (
                      <RaceRow key={race.id} data={race} path="HorseRacing" />
                    ))
                  )}

                  <SportsNameHeader sportName="Greyhound" showColumns={false} />
                  {greyhoundLoading ? (
                    <div className="flex justify-center items-center gap-x-1 py-4 text-black dark:text-white">
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Loading events...
                    </div>
                  ) : greyhoundRows.length === 0 ? (
                    <div className="flex items-center justify-center py-8">
                      <span className="text-[16px] font-bold text-black dark:text-white">
                        No Active Events Found
                      </span>
                    </div>
                  ) : (
                    greyhoundRows.map((race) => (
                      <RaceRow key={race.id} data={race} path="Greyhound" />
                    ))
                  )}
                </>
              )} */}
            </>
          </div>
        )}
      </div>
    </div>
  );
};

export default Inplay;
// <EmptyState className="w-full" message="No Data Available" />
