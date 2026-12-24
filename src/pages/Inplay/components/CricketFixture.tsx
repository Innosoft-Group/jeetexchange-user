import React from 'react';
import InplayRow from './InplayRow';
import { SportName, SportsNameType } from '@/types/market';
import SportsNameHeader from '@/components/common/SportsNameHeader';

interface CricketSectionProps {
  matches: any[];
  sportName: SportName;
  shouldShow?: string;
}
const CricketFixture: React.FC<CricketSectionProps> = ({ matches, sportName, shouldShow }) => {
  return (
    <>
      <SportsNameHeader
        sportName={shouldShow ? undefined : (sportName.toUpperCase() as SportsNameType)}
        showColumns={!!matches?.length}
      />
      {matches?.length ? (
        matches.map((match, index) => <InplayRow key={index} match={match} sportName={sportName} />)
      ) : (
        <div className="flex items-center justify-center py-8 ">
          <span className="text-[16px] font-bold text-black dark:text-white">
            No Active Events Found
          </span>
        </div>
      )}
    </>
  );
};

export default CricketFixture;
