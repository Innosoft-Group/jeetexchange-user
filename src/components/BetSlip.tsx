import { valueFormatter } from '@/helpers';
import useBetSlip from '@/hooks/useBetSlip';
import { useEffect, useRef, useState } from 'react';
import StakeModal from './StakeModal';
import LoaderTwo from './common/LoaderTwo';

type Props = {};

const BetSlip = (props: Props) => {
  const [open, setOpen] = useState<boolean>(false);
  const {
    betDetails,
    isLoading,
    stakesArr,
    handleStakeChange,
    handlePlaceBet,
    handleReset,
    increaseStake,
    increaseOdds,
    decreaseOdds,
    betPL,
    estimatedProfit,
  } = useBetSlip();
  const { runnerName, marketName, betOn, rate, stake, min, max, marketType } = betDetails;

  const desktopRef = useRef<HTMLDivElement>(null);
  const mobileRef = useRef<HTMLDivElement>(null);

  // Bring the slip into view when it opens (or the selection changes) if it renders below the fold
  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      const el = [desktopRef.current, mobileRef.current].find((node) => node?.offsetParent);
      el?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    });
    return () => cancelAnimationFrame(frame);
  }, [runnerName, marketName, betOn]);

  const isOddsChangeButtonDisabled =
    marketName?.toLowerCase() === 'match odds' && marketType?.toLowerCase() === 'normal'
      ? false
      : true;

  const isBack = betOn === 'BACK';
  const labelBg = isBack ? '#72BBEF' : '#FAA9BA';
  const bodyBg = isBack ? '#D7E8F4' : '#F6E6EA';

  const numpadKeys = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '0', '00', '✕'];
  const handleNumpad = (val: string) => {
    if (val === '✕') {
      handleStakeChange(String(stake ?? '').slice(0, -1));
    } else {
      handleStakeChange(String(stake ?? '') + val);
    }
  };
  return (
    <>
      {/* ── Desktop layout (md+) ── */}
      <div
        ref={desktopRef}
        style={{ border: `1px solid ${labelBg}` }}
        className={`relative hidden md:flex scroll-my-4 text-black text-[12px] border-2 border-gray-300 w-full`}
      >
        {/* Left vertical label */}
        <div
          className="flex items-center justify-center shrink-0"
          style={{ backgroundColor: labelBg, width: 28 }}
        >
          <span
            className="text-[14px] font-bold text-black select-none"
            style={{ writingMode: 'vertical-rl', transform: 'rotate(180deg)', letterSpacing: 1 }}
          >
            {isBack ? 'Back' : 'Lay'}
          </span>
        </div>

        <div className="flex-1 flex flex-col" style={{ backgroundColor: bodyBg }}>
          <div className="flex items-center justify-between px-[5px] pt-[5px] pb-0.5">
            <div className="flex items-center gap-2 relative">
              <div className="flex items-center border border-[#B4C1CD] rounded">
                <button
                  type="button"
                  onClick={decreaseOdds}
                  disabled={isOddsChangeButtonDisabled || isLoading}
                  className={`w-6 h-6 md:w-7 md:h-7 bg-[#46494C] text-white flex items-center justify-center rounded-l text-[13px] font-bold active:scale-95 ${isBack ? 'text-[#95CBF0]' : 'text-[#FAA9BA]'}`}
                >
                  -
                </button>
                <div
                  className={`${isBack ? 'text-[#95CBF0]' : 'text-[#FAA9BA]'} font-semibold text-[10px] whitespace-nowrap min-w-[80px] h-7 flex items-center justify-center bg-[#363A3D]`}
                >
                  {isBack ? 'Back' : 'Lay'} <span className="text-white px-1">|</span>
                  <span className="text-[12px] text-white"> {rate ?? ''}</span>
                </div>
                <button
                  type="button"
                  onClick={increaseOdds}
                  disabled={isOddsChangeButtonDisabled || isLoading}
                  className={`w-6 h-7 bg-[#46494C] text-white flex items-center justify-center rounded-r text-[13px] font-bold active:scale-95 ${isBack ? 'text-[#95CBF0]' : 'text-[#FAA9BA]'}`}
                >
                  +
                </button>
              </div>
              <div className="flex items-center bg-[#363A3D] rounded h-[28px] min-w-[120px]">
                <div
                  className={`${isBack ? 'text-[#95CBF0]' : 'text-[#FAA9BA]'} font-semibold text-[10px] whitespace-nowrap pl-2 h-7 flex items-center justify-center`}
                >
                  Stake <span className="text-white px-1">|</span>
                </div>
                <input
                  type="text"
                  value={String(stake ?? '')}
                  onChange={(e) => handleStakeChange(e.target.value)}
                  disabled={isLoading}
                  placeholder="Stake"
                  className="w-full max-w-[70px] outline-none bg-transparent text-white font-bold placeholder-gray-400 text-[12px] disabled:opacity-60"
                />
              </div>
              <div className="flex items-center bg-[#363A3D] rounded h-[28px] min-w-[120px]">
                <div
                  className={`${isBack ? 'text-[#95CBF0]' : 'text-[#FAA9BA]'} font-semibold text-[10px] whitespace-nowrap pl-2 h-7 flex items-center justify-center`}
                >
                  Profit <span className="text-white px-1">|</span>
                </div>
                <input
                  type="text"
                  value={estimatedProfit?.toFixed(2)}
                  readOnly
                  placeholder="Profit"
                  className="w-full max-w-[70px] outline-none bg-transparent text-white font-bold placeholder-gray-400 text-[12px]"
                />
              </div>
            </div>
            <div className="text-right mr-2 shrink-0 flex gap-3">
              <div
                className="font-bold text-[12px] leading-tight max-w-[160px] truncate"
                title={`${marketName} ${runnerName ? `> ${runnerName}` : ''}`}
              >
                {marketName} {runnerName ? `> ${runnerName}` : ''}
              </div>
              <div className="text-[12px] text-[#212529BF] leading-tight">
                Min {min ?? '0.00'} | Max {max ? valueFormatter.format(Number(max)) : '0.00'}
              </div>
            </div>
          </div>
          <div className="flex items-center justify-between gap-[6px] px-2 pb-[5px]">
            <div className={`flex items-center gap-1 ${isLoading ? 'opacity-40' : ''}`}>
              {Array.isArray(stakesArr) &&
                stakesArr.map(({ label, value }, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => increaseStake(value ? Number(value) : 0)}
                    disabled={isLoading}
                    title={String(label)}
                    className={`${isBack ? 'bg-[#95CBF0] border-[#72BBEF]' : 'bg-[#FAA9BA] border-[#98727B]'} hover:bg-gray-50 active:scale-95 text-black border rounded px-3 py-[3px] text-[12px] disabled:cursor-not-allowed`}
                  >
                    {valueFormatter.format(Number(label))}
                  </button>
                ))}
            </div>
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={handleReset}
                className="bg-[#FF585B] active:scale-95 text-white px-4 py-[5px] text-[12px] rounded shrink-0 border border-[#E40539]"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handlePlaceBet}
                disabled={isLoading || !stake || !rate}
                className="bg-[#008004] hover:bg-[#219653] active:scale-95 text-white px-4 py-[5px] text-[12px] rounded shrink-0 disabled:opacity-50 disabled:cursor-not-allowed border border-[#008004]"
              >
                Place Bet
              </button>
            </div>
          </div>
        </div>

        {isLoading && (
          <div className="absolute inset-y-0 left-0 z-10 flex items-center gap-2 whitespace-nowrap rounded bg-black/45 px-3 w-full">
            <LoaderTwo
              text="Your Bet is Getting Placed, Please wait"
              className="text-white text-[11px] font-semibold"
            />
          </div>
        )}
      </div>

      {/* ── Mobile layout (below md) ── */}
      <div
        ref={mobileRef}
        className="flex md:hidden scroll-mt-4 scroll-mb-24 text-black text-[12px] w-full"
        style={{ border: `1px solid ${labelBg}` }}
      >
        {/* Left vertical label */}
        <div
          className="flex items-center justify-center shrink-0"
          style={{ backgroundColor: labelBg, width: 24 }}
        >
          <span
            className="text-[13px] font-bold text-black select-none"
            style={{ writingMode: 'vertical-rl', transform: 'rotate(180deg)', letterSpacing: 1 }}
          >
            {isBack ? 'Back' : 'Lay'}
          </span>
        </div>

        <div className="flex-1 flex flex-col relative" style={{ backgroundColor: bodyBg }}>
          {isLoading && (
            <div className="absolute inset-0 z-30 flex items-center justify-center gap-2 bg-black/60 px-3 text-center">
              <LoaderTwo
                text="Your Bet is Getting Placed, Please wait"
                className="text-white text-[12px] font-semibold"
              />
            </div>
          )}
          <div className="flex items-center gap-2">
            <div className="flex items-center border border-[#B4C1CD] rounded">
              <button
                type="button"
                onClick={decreaseOdds}
                disabled={isOddsChangeButtonDisabled || isLoading}
                className={`w-6 h-7 bg-[#46494C] text-white flex items-center justify-center rounded-l text-[13px] font-bold disabled:opacity-40 active:scale-95 ${isBack ? 'text-[#95CBF0]' : 'text-[#FAA9BA]'}`}
              >
                -
              </button>
              <div
                className={`${isBack ? 'text-[#95CBF0]' : 'text-[#FAA9BA]'} font-semibold text-[10px] whitespace-nowrap min-w-[80px] h-7 flex items-center justify-center bg-[#363A3D]`}
              >
                {isBack ? 'Back' : 'Lay'} <span className="text-white px-1">|</span>
                <span className="text-[12px] text-white"> {rate ?? ''}</span>
              </div>
              <button
                type="button"
                onClick={increaseOdds}
                disabled={isOddsChangeButtonDisabled || isLoading}
                className={`w-6 h-7 bg-[#46494C] text-white flex items-center justify-center rounded-r text-[13px] font-bold disabled:opacity-40 active:scale-95 ${isBack ? 'text-[#95CBF0]' : 'text-[#FAA9BA]'}`}
              >
                +
              </button>
            </div>
            <div className="flex items-center bg-[#363A3D] rounded h-[28px] min-w-[50px]">
              <div
                className={`${isBack ? 'text-[#95CBF0]' : 'text-[#FAA9BA]'} font-semibold text-[10px] whitespace-nowrap pl-2 h-7 flex items-center justify-center`}
              >
                Stake <span className="text-white px-1">|</span>
              </div>
              <input
                type="text"
                value={String(stake ?? '')}
                onChange={(e) => handleStakeChange(e.target.value)}
                disabled={isLoading}
                placeholder="Stake"
                className="w-full max-w-[70px] outline-none bg-transparent text-white font-bold placeholder-gray-400 text-[12px] disabled:opacity-60"
              />
            </div>
            <div className="flex items-center bg-[#363A3D] rounded h-[28px] min-w-[50px]">
              <div
                className={`${isBack ? 'text-[#95CBF0]' : 'text-[#FAA9BA]'} font-semibold text-[10px] whitespace-nowrap pl-2 h-7 flex items-center justify-center`}
              >
                Profit <span className="text-white px-1">|</span>
              </div>
              <input
                type="text"
                value={estimatedProfit?.toFixed(2)}
                readOnly
                placeholder="Profit"
                className="w-full max-w-[70px] outline-none bg-transparent text-white font-bold placeholder-gray-400 text-[12px]"
              />
            </div>
          </div>

          {/* Min / Max */}
          <div className="text-[11px] text-gray-600 px-2 py-1">
            Min {min ?? '0.00'} | Max {max ? valueFormatter.format(Number(max)) : '0.00'}
          </div>

          {/* Quick stake buttons – 6 columns */}
          <div className="grid grid-cols-3 gap-[3px] px-1 pb-1">
            {Array.isArray(stakesArr) &&
              stakesArr.map(({ label, value }, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => increaseStake(value ? Number(value) : 0)}
                  disabled={isLoading}
                  title={String(label)}
                  className={`${isBack ? 'bg-[#95CBF0] border-[#72BBEF]' : 'bg-[#FAA9BA] border-[#98727B]'} hover:bg-gray-50 active:scale-95 text-black border rounded px-3 py-1.5 text-[12px] disabled:cursor-not-allowed`}
                >
                  {valueFormatter.format(Number(label))}
                </button>
              ))}
          </div>

          {/* Numpad – 6 columns × 2 rows */}
          <div className="grid grid-cols-6 gap-[3px] px-1 pb-1">
            {numpadKeys.map((key) => (
              <button
                style={{ border: `1px solid ${labelBg}` }}
                key={key}
                type="button"
                onClick={() => handleNumpad(key)}
                disabled={isLoading}
                className="bg-white active:scale-95 text-black rounded py-[5px] text-[12px] flex items-center justify-center disabled:cursor-not-allowed disabled:opacity-60"
              >
                {key === '✕' ? (
                  <span className="bg-black text-white text-[11px] font-bold   leading-none flex items-center justify-center ">
                    ✕
                  </span>
                ) : (
                  key
                )}
              </button>
            ))}
          </div>

          {/* Cancel + Place Bet */}
          <div className="relative z-20 flex gap-[3px] px-1 pb-1">
            <button
              type="button"
              onClick={handleReset}
              className="flex-1 bg-[#FF585B] active:scale-95 text-white py-1 text-[13px]  rounded border border-[#E40539]"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={handlePlaceBet}
              disabled={isLoading || !stake || !rate}
              className="flex-1 bg-[#008004] active:scale-95 text-white py-1 text-[13px]  rounded disabled:opacity-50 disabled:cursor-not-allowed border border-[#008004]"
            >
              Place Bet
            </button>
          </div>
        </div>
      </div>

      <StakeModal isOpen={open} onClose={() => setOpen(false)} />
    </>
  );
};

export default BetSlip;
