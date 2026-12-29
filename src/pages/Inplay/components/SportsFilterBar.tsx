// SportsFilterBar.tsx
import React from 'react';
import CricketIcon from '@/assets/icons/sports/cricket.svg';
import FootballIcon from '@/assets/icons/sports/football.svg';
import TennisIcon from '@/assets/icons/sports/tennis.svg';
import { SportName } from '@/types/market';

interface SportsFilterBarProps {
  activeTab: SportName;
  setActiveTab: (tab: SportName) => void;
}

const SportsFilterBar: React.FC<SportsFilterBarProps> = ({ activeTab, setActiveTab }) => {
  const tabs: { id: SportName; label: string; icon?: string }[] = [
    { id: 'all', label: 'All' },
    { id: 'cricket', label: 'Cricket', icon: CricketIcon },
    // { id: 'football', label: 'Football', icon: FootballIcon },
    // { id: 'tennis', label: 'Tennis', icon: TennisIcon },
    // { id: 'greyhound', label: 'Grey Hound', icon: GreyhoundIcon },
    // { id: 'horse', label: 'Horse Race matches', icon: HorseIcon },
  ];

  return (
    <div className="w-full p-1 sm:p-3">
      <div className="flex items-center gap-3">
        {/* Scrollable Tab Container */}
        <div className="flex-1 overflow-x-auto scrollbar-hide">
          <div className="flex items-center gap-1.5 min-w-max overflow-x-auto">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={` max-md:border  flex items-center justify-center gap-1 px-2 h-8 sm:px-4 sm:h-10 rounded-full border transition-all duration-200 whitespace-nowrap border-black hover:shadow-lg  
                  ${activeTab === tab.id ? 'bg-tabBtn  text-white' : 'text-black'}
                  `}
                >
                  {Icon && <img src={Icon} alt="" className="w-4 h-4" />}
                  <span className="text-xs shrink-0 font-bold tracking-wider uppercase   ">
                    {tab.label}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

export default SportsFilterBar;
