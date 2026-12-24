import React from 'react';

const EventsTable = ({ rounded }: { rounded?: boolean }) => {
  const matches = [
    {
      id: 1,
      name: 'England v New Zealand',
      dateTime: '22 Jun 19:30',
      isLive: true,
      back1: '1.20',
      lay1: '1.66',
      back2: '2.50',
      lay2: '8.00',
    },
    {
      id: 2,
      name: 'Worcestershire v Gloucestershire',
      dateTime: '19 Jun 15:30',
      league: 'County Championship',
      isLive: false,
      back1: '1.20',
      lay1: '1.66',
      back2: '2.50',
      lay2: '8.20',
    },
    {
      id: 3,
      name: 'Royal Nimar Eagles v Bhopal Leopards',
      dateTime: '22 Jun 15:00',
      league: 'Madhya Pradesh T20 League',
      isLive: false,
      back1: '1.44',
      lay1: '1.59',
      back2: '2.68',
      lay2: '3.25',
    },
    {
      id: 4,
      name: 'Malwa Stallions v Rewa Jaguars',
      dateTime: '22 Jun 19:30',
      league: 'Madhya Pradesh T20 League',
      isLive: false,
      back1: '1.58',
      lay1: '1.74',
      back2: '2.18',
      lay2: '3.60',
    },
    {
      id: 5,
      name: 'India v Australia',
      dateTime: '22 Jun 19:30',
      isLive: true,
      back1: '1.30',
      lay1: '1.35',
      back2: '5.50',
      lay2: '5.80',
    },
  ];

  return (
    <div
      className={`${rounded && 'rounded-[10px]'} bg-cardBg px-[2px] pt-[4px] pb-[3px] shadow-[0_0_1rem_#0000001a]`}
    >
      {/* Desktop Header */}
      <div className="hidden items-center justify-between px-[5px] py-[2px] lg:flex">
        <div className="flex-1" />

        <div className="flex gap-[2px]">
          <div className="flex w-[132px] justify-center">
            <span className="flex size-[20px] items-center justify-center rounded-full bg-bg1x2 text-[9px] font-bold text-white">
              1
            </span>
          </div>

          <div className="flex w-[132px] justify-center">
            <span className="flex size-[20px] items-center justify-center rounded-full bg-bg1x2 text-[9px] font-bold text-white">
              X
            </span>
          </div>

          <div className="flex w-[132px] justify-center">
            <span className="flex size-[20px] items-center justify-center rounded-full bg-bg1x2 text-[9px] font-bold text-white">
              2
            </span>
          </div>
        </div>
      </div>

      <div className="hidden w-full border-b border-border-color lg:block" />

      {/* Match List */}
      {matches.map((match) => (
        <div key={match.id}>
          {/* Mobile Layout */}
          <div className="block lg:hidden">
            {/* Match Info */}
            <div className="flex items-start justify-between px-[4px] pt-[6px]">
              <div className="min-w-0 flex-1">
                <h3 className="truncate text-[14px] font-bold text-eventText">
                  {match.isLive && (
                    <span className="mr-1 mt-[2px] inline-flex rounded-[4px] bg-danger px-[5px] py-[1px] text-[10px] text-white">
                      LIVE
                    </span>
                  )}
                  {match.name}
                </h3>

                <div className="mt-[2px] flex items-center text-[12px] text-[#4a4a4a]">
                  <img src="/images/match-icon/watch.png" alt="" className="mr-1 h-3 w-3" />

                  <span>{match.dateTime}</span>

                  {match.league && (
                    <>
                      <span className="mx-1">|</span>
                      <span className="truncate">{match.league}</span>
                    </>
                  )}
                </div>
              </div>

              <div className="ml-2 flex shrink-0 items-center">
                <img src="/images/match-icon/bm-icon1.svg" alt="BM" className="mr-[2px] h-[22px]" />
                <img
                  src="/images/match-icon/fancy-icon1.svg"
                  alt="Fancy"
                  className="mr-[2px] h-[22px]"
                />

                <img src="/images/match-icon/tv-icon1.svg" alt="TV" className="h-[22px]" />
              </div>
            </div>

            {/* Odds */}
            <ul className="mt-[6px] mb-[4px] flex gap-[2px] px-[2px]">
              <li className="flex h-7 flex-1 items-center justify-center rounded-[6px] bg-[#72bbef] text-[13px] font-bold text-black">
                {match.back1}
              </li>

              <li className="flex h-7 flex-1 items-center justify-center rounded-[6px] bg-[#faa9ba] text-[13px] font-bold text-black">
                {match.lay1}
              </li>

              <li className="flex h-7 flex-1 items-center justify-center rounded-[6px] bg-[#72bbef]" />

              <li className="flex h-7 flex-1 items-center justify-center rounded-[6px] bg-[#faa9ba]" />

              <li className="flex h-7 flex-1 items-center justify-center rounded-[6px] bg-[#72bbef] text-[13px] font-bold text-black">
                {match.back2}
              </li>

              <li className="flex h-7 flex-1 items-center justify-center rounded-[6px] bg-[#faa9ba] text-[13px] font-bold text-black">
                {match.lay2}
              </li>
            </ul>
          </div>

          {/* Desktop Layout */}
          <div className="hidden cursor-pointer items-center justify-between lg:flex">
            <div className="flex flex-1 items-center justify-between px-[4px]">
              <div className="flex flex-col overflow-hidden">
                {match.isLive ? (
                  <h3 className="flex items-center overflow-hidden text-ellipsis whitespace-nowrap text-sm font-bold leading-[24px] text-eventText">
                    <span className="mr-[3px] inline-flex h-4 items-center justify-center rounded-[5px] bg-danger px-[5px] text-[10px] leading-[11px] text-white">
                      Live
                    </span>
                    {match.name}
                  </h3>
                ) : (
                  <h3 className="overflow-hidden text-ellipsis whitespace-nowrap text-sm font-bold leading-[24px] text-eventText">
                    <span className="font-semibold">{match.dateTime}</span>
                    <span className="mx-1">|</span>
                    {match.name}
                  </h3>
                )}
              </div>

              <div className="flex items-center">
                <img src="/images/match-icon/bm-icon1.svg" alt="BM" className="mr-[2px] h-[22px]" />
                <img
                  src="/images/match-icon/fancy-icon1.svg"
                  alt="Fancy"
                  className="mr-[3px] h-[25px] w-auto"
                />

                <img
                  src="/images/match-icon/tv-icon1.svg"
                  alt="TV"
                  className="mr-[3px] h-[25px] w-auto"
                />
              </div>
            </div>

            <ul className="my-[2.5px] flex gap-[2px]">
              <li className="flex h-7 w-[65px] items-center justify-center rounded-[8px] bg-[#72bbef] text-sm font-bold text-black">
                {match.back1}
              </li>

              <li className="flex h-7 w-[65px] items-center justify-center rounded-[8px] bg-[#faa9ba] text-sm font-bold text-black">
                {match.lay1}
              </li>

              <li className="flex h-7 w-[65px] items-center justify-center rounded-[8px] bg-[#72bbef]" />

              <li className="flex h-7 w-[65px] items-center justify-center rounded-[8px] bg-[#faa9ba]" />

              <li className="flex h-7 w-[65px] items-center justify-center rounded-[8px] bg-[#72bbef] text-sm font-bold text-black">
                {match.back2}
              </li>

              <li className="flex h-7 w-[65px] items-center justify-center rounded-[8px] bg-[#faa9ba] text-sm font-bold text-black">
                {match.lay2}
              </li>
            </ul>
          </div>

          <div className="w-full border-b border-border-color" />
        </div>
      ))}
    </div>
  );
};

export default EventsTable;
