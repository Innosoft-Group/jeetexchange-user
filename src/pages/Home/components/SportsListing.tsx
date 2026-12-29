import React, { useState } from 'react';
import { useFixtureData } from '@/pages/Inplay/Hooks/useFixtureData';
import InplayRow from '@/pages/Inplay/components/InplayRow';
import RaceRow from '@/pages/Racing/components/RaceRow';
import { Loader2 } from 'lucide-react';
import { SportName, SportsNameType } from '@/types/market';
import { useGetRacesQuery } from '@/store/api/eventsApi';

type SportItem = {
  id: number;
  name: string;
  imgUrl: string;
  sportKey: SportName | null;
  headerLabel: SportsNameType | null;
  raceSportName?: string;
};

const sportsList: SportItem[] = [
  {
    id: 1,
    name: 'Cricket',
    imgUrl: '/images/home/tabs/cicon.png',
    sportKey: 'cricket',
    headerLabel: 'CRICKET',
  },
  // {
  //   id: 2,
  //   name: 'Soccer',
  //   imgUrl: '/images/home/tabs/sportsgame-icon.svg',
  //   sportKey: 'football',
  //   headerLabel: 'FOOTBALL',
  // },
  // {
  //   id: 3,
  //   name: 'Tennis',
  //   imgUrl: '/images/home/tabs/ticon.png',
  //   sportKey: 'tennis',
  //   headerLabel: 'TENNIS',
  // },
  // {
  //   id: 4,
  //   name: 'Horse Racing',
  //   imgUrl: '/images/home/tabs/hicon.png',
  //   sportKey: 'horse',
  //   headerLabel: 'HorseRacing',
  //   raceSportName: 'HorseRacing',
  // },
  // {
  //   id: 5,
  //   name: 'Greyhound',
  //   imgUrl: '/images/home/tabs/gicon.png',
  //   sportKey: 'greyhound',
  //   headerLabel: 'Greyhound',
  //   raceSportName: 'Greyhound',
  // },
];

const SportsListing = () => {
  const [activeId, setActiveId] = useState<number>(1);

  const { cricketEvents, footballEvents, tennisEvents, isLoading } = useFixtureData();

  const activeSport = sportsList.find((s) => s.id === activeId)!;
  const isRacingSport = activeId === 4 || activeId === 5;

  const { data: horseData, isLoading: horseLoading } = useGetRacesQuery(
    { sportName: 'HorseRacing', status: 'ACTIVE' },
    { skip: activeId !== 4, pollingInterval: 10000 }
  );

  const { data: greyhoundData, isLoading: greyhoundLoading } = useGetRacesQuery(
    { sportName: 'Greyhound', status: 'ACTIVE' },
    { skip: activeId !== 5, pollingInterval: 10000 }
  );

  const eventsMap: Record<string, any[]> = {
    cricket: cricketEvents,
    football: footballEvents,
    tennis: tennisEvents,
  };

  const matches =
    !isRacingSport && activeSport.sportKey
      ? (eventsMap[activeSport.sportKey] ?? []).slice(0, 3)
      : [];

  const raceRows = isRacingSport
    ? ((activeId === 4 ? horseData?.fixture : greyhoundData?.fixture) ?? [])
        .filter(
          (item) =>
            item?.markets?.length > 0 &&
            !item.markets.some((m) => m?.name?.toLowerCase() === 'forecast')
        )
        .slice(0, 3)
    : [];

  const showLoader = isRacingSport ? horseLoading || greyhoundLoading : isLoading;
  const isEmpty = isRacingSport ? raceRows.length === 0 : matches.length === 0;

  return (
    <div>
      <div className="flex my-[10px] mr-[10px] gap-1 md:gap-0 overflow-scroll scrollbar-hide">
        {sportsList.map((item) => (
          <li
            key={item.id}
            onClick={() => setActiveId(item.id)}
            style={
              activeId === item.id
                ? { backgroundColor: '#fec733', boxShadow: 'inset 0 0 14px 11px #fbac40' }
                : undefined
            }
            className="
              relative flex items-center justify-center
              w-[100px] sm:w-[200px] px-[10px] sm:px-[30px] py-[15px]
              md:mr-[10px] overflow-hidden rounded-[10px]
              bg-[#1f2c38] text-[11px] sm:text-[16px] font-bold
              text-white uppercase cursor-pointer leading-none
              border-b-3 border-transparent shrink-0
              hover:bg-[#fec733] hover:shadow-[inset_0_0_14px_11px_#fbac40]
            "
          >
            {item.name}
            <img
              src={item.imgUrl}
              alt={item.name}
              className="absolute top-[14px] sm:top-[5px] right-[-3px] w-[40px] sm:w-[27%] sm:h-[50px] opacity-60 z-[5]"
            />
          </li>
        ))}
      </div>

      <div className=" rounded-[10px]">
        {showLoader ? (
          <div className="flex justify-center items-center gap-x-1 py-6 text-black dark:text-white">
            <Loader2 className="mr-2 h-5 w-5 animate-spin" />
            Loading events...
          </div>
        ) : isEmpty ? (
          <div className="flex items-center justify-center py-6">
            <span className="text-[16px] font-bold text-black dark:text-white">
              No Active Events Found
            </span>
          </div>
        ) : isRacingSport ? (
          raceRows.map((race) => (
            <RaceRow key={race.id} data={race} path={activeSport.raceSportName} />
          ))
        ) : (
          <div className="dark:bg-darkPanelBg pt-2 rounded-[10px] overflow-hidden">
            <div className="hidden md:flex items-center justify-between border-b border-[#D9D9D9] dark:border-[#313131] mb-0.5 pb-0.5">
              <div></div>
              <div className="grid grid-cols-3 w-[32%]">
                {(['1', 'X', '2'] as const).map((label) => (
                  <div key={label} className="w-full flex items-center justify-center">
                    <span className="flex size-[20px] items-center justify-center rounded-full bg-bg1x2 text-[9px] font-bold text-white">
                      {label}
                    </span>
                  </div>
                ))}
              </div>
            </div>
            {matches.map((match, index) => (
              <InplayRow key={index} match={match} sportName={activeSport.sportKey!} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default SportsListing;
