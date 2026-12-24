import useResponsiveHeights from '@/hooks/useResponsiveHeights';
import { cn } from '@/utils';
import { Icons } from '@/utils/Icons';
import React, { useCallback, useRef, useState } from 'react';
type TabKey = 'scorecard' | 'livetv' | 'odds' | 'matchedBets';
type Props = {
  liveScoreUrl: string;
  liveTvUrl: string;
  type: string;
  isLive: boolean;
  handleToggle: (key: TabKey) => void;
  setActiveMobileTab: React.Dispatch<React.SetStateAction<TabKey>>;
  activeMobileTab: TabKey;
  iframeHeight: number;
  setIframeHeight: React.Dispatch<React.SetStateAction<number>>;
};
export const sharedIframe = (url: string | undefined, className: string) =>
  url ? (
    <iframe
      src={url}
      className={className}
      sandbox="allow-scripts allow-same-origin allow-popups"
      allow="autoplay; fullscreen"
      allowFullScreen={true}
    />
  ) : null;

const Scorecard = (props: Props) => {
  const {
    liveScoreUrl,
    liveTvUrl,
    type,
    isLive,
    handleToggle,
    activeMobileTab,
    iframeHeight,
    setIframeHeight,
    setActiveMobileTab,
  } = props;

  const { default: DEFAULT_HEIGHT, expanded: EXPANDED_HEIGHT } = useResponsiveHeights();

  const [isOpen, setIsOpen] = useState<boolean>(true);

  const isExpanded = iframeHeight === EXPANDED_HEIGHT;

  const handleClose = () => {
    setIsOpen((prev) => {
      if (!prev) setIframeHeight(DEFAULT_HEIGHT);
      return !prev;
    });
  };

  const handleToggleHeight = useCallback(() => {
    setIframeHeight((prev) => (prev === DEFAULT_HEIGHT ? EXPANDED_HEIGHT : DEFAULT_HEIGHT));
  }, []);

  // ✅ Removed 'scorecard' tab, scorecard shown alongside odds/matchedBets
  const mobileTabs: { key: TabKey; label: string; isLive?: boolean }[] = [
    { key: 'odds', label: 'ODDS' },
    { key: 'matchedBets', label: 'MATCHED BETS' },
    { key: 'livetv', label: 'LIVE STREAM', isLive: isLive },
  ];

  // ✅ Show scorecard when on odds or matchedBets tab
  // After
  const showScorecard = type === 'game' && activeMobileTab === 'odds';

  // ✅ Show livetv iframe when on livetv tab
  const showLiveTv = activeMobileTab === 'livetv';

  return (
    <div>
      {/* ── MOBILE ── */}
      <div className="xl:hidden">
        <div className={cn('gap-3 font-normal text-center my-2 grid grid-cols-3')}>
          {mobileTabs.map((tab) => {
            const isDisabled = tab.key === 'livetv' && !tab.isLive;

            return (
              <div
                key={tab.key}
                onClick={() => {
                  if (isDisabled) return;
                  handleToggle(tab.key);
                }}
                className={cn(
                  'py-1 px-3 border text-xs rounded-[20px] transition-all text-[10px]',
                  isDisabled
                    ? 'border-gray-300 text-gray-400 cursor-not-allowed'
                    : 'border-white cursor-pointer',
                  activeMobileTab === tab.key && !isDisabled && 'bg-btn-gradient2 text-white'
                )}
              >
                {tab.key === 'livetv' ? (tab.isLive ? 'LIVE TV' : 'STARTS SOON') : tab.label}
              </div>
            );
          })}
        </div>

        {/* ✅ Scorecard always mounted when type=game, just hidden via CSS */}
        {type === 'game' && (
          <>
            <div
              className="relative bg-[#322f32] overflow-hidden rounded-md"
              style={{
                height: showScorecard ? `${iframeHeight}px` : '0px',
                transition: 'height 300ms ease',
              }}
            >
              {sharedIframe(liveScoreUrl, 'w-full h-full')}
            </div>

            {/* ✅ Button is now OUTSIDE the animated container */}
            {showScorecard && (
              <div className="bg-[#322f32] w-full flex justify-center py-1 rounded-b-md">
                <button onClick={handleToggleHeight}>
                  {isExpanded ? (
                    <Icons.arrowUp className="text-white text-lg" /> // ✅ white on dark bg
                  ) : (
                    <Icons.arrowDown className="text-white text-lg" /> // ✅ white on dark bg
                  )}
                </button>
              </div>
            )}
          </>
        )}
        {/* ✅ LiveTV iframe */}
        {showLiveTv && (
          <div className="relative bg-[#322f32] overflow-hidden rounded-md">
            <div style={{ height: `215px`, transition: 'height 300ms ease' }}>
              {sharedIframe(liveTvUrl, 'w-full aspect-video')}
            </div>
          </div>
        )}
      </div>

      {/* ── DESKTOP ── */}
      {/* {type === 'game' && (
        <div className="hidden xl:block">
          <div
            className="xl:bg-btn-gradient2 flex items-center justify-between text-xs font-normal py-2 px-5 rounded-[20px] border border-white cursor-pointer"
            onClick={handleClose}
          >
            <div>LIVE SCORE</div>
            {isOpen ? <Icons.arrowUp /> : <Icons.arrowDown />}
          </div>

          <div
            className="relative bg-[#322f32] touch-manipulation overflow-hidden"
            style={{
              height: isOpen ? `${iframeHeight}px` : '0px',
              transition: 'height 300ms ease',
            }}
          >
            {isOpen && (
              <>
                <div className="flex rounded-sm p-1 h-full">
                  {sharedIframe(liveScoreUrl, 'flex-1 w-full h-full')}
                </div>

                <div className="bg-[#322f32] w-full absolute bottom-0 flex justify-center">
                  <button onClick={handleToggleHeight}>
                    {isExpanded ? (
                      <Icons.arrowUp className="text-white text-lg" />
                    ) : (
                      <Icons.arrowDown className="text-white text-lg" />
                    )}
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      )} */}
    </div>
  );
};
export default Scorecard;
