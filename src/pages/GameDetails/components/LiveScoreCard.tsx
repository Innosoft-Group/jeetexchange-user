import useScorecardAutoHeight from '@/hooks/useScorecardAutoHeight';
import { cn } from '@/utils';
import React, { useCallback, useState } from 'react';
import { IoIosArrowDown } from 'react-icons/io';

const LiveScoreCard = ({
  liveScoreUrl,
  className = '',
}: {
  liveScoreUrl: string | null;
  className?: string;
}) => {
  const [iframeHeight, setIframeHeight] = useState(140);
  const { iframeRef, contentHeight, handleLoad } = useScorecardAutoHeight();

  const handleSetIframeHeight = useCallback(() => {
    setIframeHeight((prev) => (prev === 140 ? 400 : 140));
  }, []);

  if (!liveScoreUrl) return null;

  return (
    <div
      className={cn('relative overflow-hidden bg-[#322f32]', className)}
      style={{ height: `${contentHeight ?? iframeHeight}px`, transition: 'height 300ms ease' }}
    >
      <iframe
        ref={iframeRef}
        src={liveScoreUrl}
        title="Live Scorecard"
        className="block w-full h-full border-0"
        sandbox="allow-scripts allow-same-origin allow-popups"
        referrerPolicy="no-referrer"
        onLoad={handleLoad}
      />

      {/* Fallback toggle: once the embed reports its height, it handles expand/collapse itself */}
      {contentHeight === null && (
        <div className="absolute bottom-0 w-full flex justify-center bg-[#322f32]">
          <button onClick={handleSetIframeHeight}>
            <IoIosArrowDown className="text-yellow-300 text-[20px]" />
          </button>
        </div>
      )}
    </div>
  );
};

export default LiveScoreCard;
