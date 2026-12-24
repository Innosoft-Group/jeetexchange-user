import { useGetEventsQuery } from '@/store/api/eventsApi';
import { debounce } from '@/utils';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useLocation, useParams } from 'react-router-dom';
type MatchTag = 'streaming' | 'fancy' | 'bookmaker' | 'premium';

export type Match = {
  eventId: number;
  eventName: string;
  competitionName?: string;
  inplay: boolean;
  tags: MatchTag[];
  time?: Date | string;
  marketId: number | string;
  sport?: string;
  odds: { price?: number | string | null | undefined; type: 'back' | 'lay' }[];
};
export const useFixtureData = (sportName?: string) => {
  const userTriggeredRef = useRef(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [dummySearchTerm, setDummySearchTerm] = useState('');
  const [activeTab, setActiveTab] = useState('In-Play');

  const { competitionId } = useParams();
  const { pathname } = useLocation();
  const isInplay = pathname.startsWith('/inplay');
  const prevSportRef = useRef<string | undefined>(sportName);

  useMemo(() => {
    if (prevSportRef.current !== sportName) {
      userTriggeredRef.current = true;
      prevSportRef.current = sportName;
    }
  }, [sportName]);

  const apiSportName = useMemo(
    () => (sportName === 'Football' ? 'Soccer' : sportName || ''),
    [sportName]
  );

  const queryParams = useMemo(
    () => ({
      sportName: apiSportName,
      competitionId: Number(competitionId),
      inplay: !searchTerm && isInplay && activeTab === 'In-Play',
      ...(!searchTerm && {
        matchTime: activeTab === 'Today' ? 'today' : activeTab === 'Upcoming' ? 'upcoming' : '',
      }),
      status: 'ACTIVE',
      search: searchTerm,
    }),
    [apiSportName, competitionId, searchTerm, isInplay, activeTab]
  );

  const { data, isLoading, isFetching } = useGetEventsQuery(queryParams, {
    pollingInterval: 2000,
  });

  const { fixture } = data ?? {};

  const transformEvents = useCallback((events: any[]): Match[] => {
    return (
      events?.map((ev) => ({
        eventId: Number(ev.id),
        eventName: ev.name,
        competitionName: ev.competition?.name ?? '',
        inplay: ev.inplay,
        time: ev.startTime,
        marketId: ev.marketId,
        isFancy: ev.isFancy,
        isBookmaker: ev.isBookmaker,
        sport: ev.sport || '',
        tags: [
          ...(ev.isFancy ? ['fancy' as MatchTag] : []),
          ...(ev.isBookmaker ? ['bookmaker' as MatchTag] : []),
          ...(ev.isPremiumFancy ? ['premium' as MatchTag] : []),
          ...(ev.inplay ? ['streaming' as MatchTag] : []),
        ],
        runners: ev.runners?.map((runner: any) => ({
          runnerName: runner.runnerName || '',
          odds: [
            { price: runner.backPrice1, size: runner.backSize1, type: 'back' },
            { price: runner.layPrice1, size: runner.laySize1, type: 'lay' },
          ],
        })),
        odds: [
          { price: ev.runners?.[0]?.backPrice1, type: 'back' },
          { price: ev.runners?.[0]?.layPrice1, type: 'lay' },
          { price: ev.runners?.[2]?.backPrice1, type: 'back' },
          { price: ev.runners?.[2]?.layPrice1, type: 'lay' },
          { price: ev.runners?.[1]?.backPrice1, type: 'back' },
          { price: ev.runners?.[1]?.layPrice1, type: 'lay' },
        ],
      })) ?? []
    );
  }, []);

  const allEvents = useMemo(() => transformEvents(fixture ?? []), [fixture, transformEvents]);

  const groupedEvents = useMemo(
    () =>
      allEvents.reduce(
        (acc, ev) => {
          const sport = ev.sport?.toLowerCase();

          if (sport === 'cricket') acc.cricket.push(ev);
          else if (sport === 'soccer') acc.football.push(ev);
          else if (sport === 'tennis') acc.tennis.push(ev);
          return acc;
        },
        {
          cricket: [] as Match[],
          football: [] as Match[],
          tennis: [] as Match[],
        }
      ),
    [allEvents]
  );
  // const groupedRaceEvents = useMemo(() => {
  //   return (
  //     fixture?.reduce(
  //       (acc, ev) => {
  //         switch (ev.sport) {
  //           case 'HorseRacing':
  //             acc.horseRacing.push(ev);
  //             break;

  //           case 'GreyhoundRacing':
  //             acc.greyhoundRacing.push(ev);
  //             break;

  //           default:
  //             break;
  //         }

  //         return acc;
  //       },
  //       {
  //         horseRacing: [] as typeof fixture,
  //         greyhoundRacing: [] as typeof fixture,
  //       }
  //     ) ?? {
  //       horseRacing: [],
  //       greyhoundRacing: [],
  //     }
  //   );
  // }, [fixture]);

  const { cricket: cricketEvents, football: footballEvents, tennis: tennisEvents } = groupedEvents;
  const debouncedSearch = useRef(debounce((val: string) => setSearchTerm(val), 500)).current;

  const handleTabChange = useCallback((tab: string) => {
    userTriggeredRef.current = true;
    setActiveTab(tab);
  }, []);

  const showLoader = isLoading || (userTriggeredRef.current && isFetching);

  useEffect(() => {
    if (!isFetching) {
      userTriggeredRef.current = false;
    }
  }, [isFetching]);

  return {
    activeTab,
    setActiveTab: handleTabChange,
    searchTerm,
    setSearchTerm,
    debouncedSearch,
    dummySearchTerm,
    setDummySearchTerm,
    // api
    isLoading: showLoader,
    isInplay,

    // data
    allEvents,
    cricketEvents,
    footballEvents,
    tennisEvents,
  };
};
