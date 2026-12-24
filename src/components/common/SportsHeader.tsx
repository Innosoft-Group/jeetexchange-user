import React from 'react';

type Props = {
  sportName?: SportsNameType;
};

import CricketIcon from '@/assets/icons/sports/cricket.svg';
import FootballIcon from '@/assets/icons/sports/football.svg';
import TennisIcon from '@/assets/icons/sports/tennis.svg';
import Greyhound from '@/assets/icons/sports/greyhound.svg';
import HorseRacing from '@/assets/icons/sports/horse.svg';
import { SportsNameType } from '@/types/market';
const SportsHeader = ({ sportName }: Props) => {
  const sportIcons = {
    CRICKET: CricketIcon,
    FOOTBALL: FootballIcon,
    TENNIS: TennisIcon,
    // Greyhound: Greyhound,
    // HorseRacing: HorseRacing,
  };

  const Icon = sportIcons[sportName ?? 'CRICKET'] || CricketIcon;
  return (
    <div className="max-md:bg-sports-header-gradient md:bg-sports-header-gradient border border-white rounded-[30px] my-1 flex justify-between items-center">
      <div className="flex items-center py-1 text-xs sm:text-lg gap-2  sm:gap-5 px-3">
        {sportName ? (
          <>
            <img src={Icon} alt="" />
            <div className="uppercase text-white text-xs sm:text-sm font-semibold">
              {sportName} Matches
            </div>
          </>
        ) : (
          <div className="uppercase text-white">Match Schedule</div>
        )}
      </div>
      <div className="max-md:hidden flex gap-1 md:gap-6 2xl:gap-12 text-white mr-3">
        <div className="w-[116px] text-center">1</div>
        <div className="w-[116px] text-center">X</div>
        <div className="w-[116px] text-center">2</div>
      </div>
    </div>
  );
};

export default SportsHeader;
