import React from 'react';

type Props = {
  sportName?: SportsNameType;
  showColumns?: boolean;
};

import CricketIcon from '@/assets/icons/sports/cricket.svg';
import FootballIcon from '@/assets/icons/sports/football.svg';
import TennisIcon from '@/assets/icons/sports/tennis.svg';
import Greyhound from '@/assets/icons/sports/greyhound.svg';
import HorseRacing from '@/assets/icons/sports/horse.svg';
import { SportsNameType } from '@/types/market';
const SportsNameHeader = ({ sportName, showColumns = true }: Props) => {
  const sportIcons = {
    CRICKET: CricketIcon,
    FOOTBALL: FootballIcon,
    TENNIS: TennisIcon,
    // Greyhound: Greyhound,
    // HorseRacing: HorseRacing,
  };

  return (
    <div className="">
      <div className=" flex h-[30px] w-full items-center justify-between bg-section-gradient px-[2px] pt-[5px] pb-[8px] text-[12px] lg:text-[14px] font-semibold">
        {sportName}
      </div>
      {showColumns && (
        <>
          <div className="max-md:hidden flex items-center justify-between px-[5px] py-[2px] pt-2">
            <div className="flex-1" />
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
          <div className="max-md:hidden w-full border-b border-border-color" />
        </>
      )}
    </div>
  );
};

export default SportsNameHeader;
