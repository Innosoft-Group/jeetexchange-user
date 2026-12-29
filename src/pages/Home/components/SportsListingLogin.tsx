import React from 'react';
import { useFixtureData } from '@/pages/Inplay/Hooks/useFixtureData';
import InplayRow from '@/pages/Inplay/components/InplayRow';
import SportsNameHeader from '@/components/common/SportsNameHeader';
import { Loader2 } from 'lucide-react';
import { SportName, SportsNameType } from '@/types/market';
import { useGetRacesQuery, RaceFixture } from '@/store/api/eventsApi';
import RaceRow from '@/pages/Racing/components/RaceRow';

type MatchSection = {
  label: string;
  type: 'match';
  sportKey: SportName;
  events: any[];
};

type RaceSection = {
  label: string;
  type: 'race';
  sportKey: string;
  events: RaceFixture[];
};

type SportSection = MatchSection | RaceSection;

const SportsListingLogin = () => {
  const { cricketEvents, footballEvents, tennisEvents, isLoading } = useFixtureData();

  // Racing is hidden for now, so don't poll for it. Drop `skip` when restoring the sections below.
  const { data: horseData, isLoading: horseLoading } = useGetRacesQuery(
    { sportName: 'HorseRacing', status: 'ACTIVE' },
    { skip: true, pollingInterval: 10000 }
  );
  const { data: greyhoundData, isLoading: greyhoundLoading } = useGetRacesQuery(
    { sportName: 'Greyhound', status: 'ACTIVE' },
    { skip: true, pollingInterval: 10000 }
  );

  const horseRacingRows = (horseData?.fixture ?? [])
    .filter((item) => item?.markets?.length > 0)
    .slice(0, 5);

  const greyhoundRows = (greyhoundData?.fixture ?? [])
    .filter((item) => item?.markets?.length > 0)
    .slice(0, 5);

  const sections: SportSection[] = [
    { label: 'Cricket', type: 'match', sportKey: 'cricket', events: cricketEvents.slice(0, 5) },
    // { label: 'Soccer', type: 'match', sportKey: 'football', events: footballEvents.slice(0, 5) },
    // { label: 'Tennis', type: 'match', sportKey: 'tennis', events: tennisEvents.slice(0, 5) },
    // { label: 'Greyhound', type: 'race', sportKey: 'Greyhound', events: greyhoundRows },
    // { label: 'Horse Racing', type: 'race', sportKey: 'HorseRacing', events: horseRacingRows },
  ];

  const getSectionLoading = (label: string) => {
    if (label === 'Horse Racing') return horseLoading;
    if (label === 'Greyhound') return greyhoundLoading;
    return isLoading;
  };

  return (
    <div className="space-y-2 dark:bg-darkPanelBg pb-10">
      {sections.map((section) => {
        const loading = getSectionLoading(section.label);
        return (
          <div key={section.label}>
            <SportsNameHeader
              sportName={section.label as SportsNameType}
              showColumns={section.type === 'match'}
            />
            <div className="bg-innerBg rounded-b-[10px]">
              {loading ? (
                <div className="flex justify-center items-center gap-x-1 py-4 text-black dark:text-white">
                  <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                  Loading events...
                </div>
              ) : section.events.length === 0 ? (
                <div className="flex items-center justify-center py-4">
                  <span className="text-[16px] font-bold text-black dark:text-white">
                    No Active Events Found
                  </span>
                </div>
              ) : section.type === 'match' ? (
                (section as MatchSection).events.map((match, index) => (
                  <InplayRow
                    key={index}
                    match={match}
                    sportName={(section as MatchSection).sportKey}
                  />
                ))
              ) : (
                <div className="flex flex-wrap py-2 gap-2">
                  {(section as RaceSection).events.map((race, index) => (
                    <RaceRow key={index} data={race} path={(section as RaceSection).sportKey} />
                  ))}
                </div>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default SportsListingLogin;
