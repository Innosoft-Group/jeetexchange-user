import { useCallback, useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import { RootState } from '@/store';
import { Icons } from '@/utils/Icons';
import useResponsiveHeights from '@/hooks/useResponsiveHeights';
import { sharedIframe } from '@/pages/GameDetails/components/Scorecard';
import { useIsAuthenticated, useIsDemoUser } from '@/hooks/redux';
import { showToastMessage } from '@/helpers';
import BetSlip from './BetSlip';
import CurrentBets from './common/CurrentBets';
import OneClickBettingSection from './OneClickBettingSection';

type Props = {
  liveScoreUrl: string;
  liveTvUrl: string;
  isLive: boolean;
};

const BettingContainer = (props: Props) => {
  const { liveScoreUrl, liveTvUrl, isLive } = props;
  const isAuthenticated = useIsAuthenticated();
  const [showTv, setShowTV] = useState(false);
  const isDemoUser = useIsDemoUser();
  const [activeTab, setActiveTab] = useState<'betSlip' | 'myBets'>('betSlip');
  const [activeTab2, setActiveTab2] = useState<'liveTv' | 'liveScore'>('liveScore');

  const { default: DEFAULT_HEIGHT, expanded: EXPANDED_HEIGHT } = useResponsiveHeights();
  const [iframeHeight, setIframeHeight] = useState<number>(DEFAULT_HEIGHT);

  const betDetails = useSelector((s: RootState) => s.betPlace.betDetails);
  useEffect(() => {
    setActiveTab('betSlip');
  }, [betDetails?.selectionId]);

  const handleToggleHeight = useCallback(() => {
    setIframeHeight((prev) => (prev === DEFAULT_HEIGHT ? EXPANDED_HEIGHT : DEFAULT_HEIGHT));
  }, []);

  const isExpanded = iframeHeight === EXPANDED_HEIGHT;

  return (
    <div className="  w-[310px] px-1 h-fit mx-1 max-xl:hidden sticky top-24 rounded-md dark:bg-darkPanelBg">
      {isAuthenticated && <OneClickBettingSection />}

      <div className="">
        {isAuthenticated && (
          <>
            <div
              style={{ background: 'linear-gradient(#fec733, #fbac40)' }}
              className="flex justify-between items-center px-1 h-[30px] text-[14px] font-bold text-black dark:text-white"
            >
              <span>Live Tv</span>

              <button
                onClick={() => setShowTV((prev) => !prev)}
                className={`relative inline-flex h-5 w-10 items-center rounded-full transition-colors duration-300 ${
                  showTv ? 'bg-green-500' : 'bg-gray-400'
                }`}
              >
                <span
                  className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform duration-300 ${
                    showTv ? 'translate-x-5' : 'translate-x-0.5'
                  }`}
                />
              </button>
            </div>
            {showTv && (
              <div
                className={`overflow-hidden transition-all duration-300 ease-in-out
  ${showTv ? 'max-h-[500px] opacity-100' : 'max-h-0 opacity-0'}`}
              >
                <div className="aspect-video border border-white">
                  {showTv && liveTvUrl && (
                    <iframe src={liveTvUrl} className="bg-black w-full h-full" allowFullScreen />
                  )}
                </div>
              </div>
            )}
          </>
        )}
        <div
          style={{ background: 'linear-gradient(#fec733, #fbac40)' }}
          className="flex justify-between items-center  px-1 h-[30px] text-[14px] font-bold text-black dark:text-white"
        >
          Matched Bets
        </div>

        <CurrentBets />
      </div>
    </div>
  );
};

export default BettingContainer;
