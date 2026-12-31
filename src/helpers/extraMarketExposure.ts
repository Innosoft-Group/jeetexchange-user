export interface OpenBet {
  selectionId?: string | number;
  /** Runner name as placed; odd/even bets end in "- ODD" or "- EVEN" */
  selection?: string;
  betOn?: string;
  odds?: string | number;
  stake?: string | number;
}

type OddEvenSide = 'ODD' | 'EVEN';

const getSide = (bet: OpenBet): OddEvenSide | null => {
  const match =
    /[_-]\s*(odd|even)\s*$/i.exec(bet.selection ?? '') ??
    /[_-]\s*(odd|even)\s*$/i.exec(String(bet.selectionId ?? ''));
  return match?.[1] ? (match[1].toUpperCase() as OddEvenSide) : null;
};

/** Total P/L of the bets for one result. A winning back bet pays (odds - 1) * stake. */
const getResultPL = (bets: OpenBet[], isWinner: (bet: OpenBet) => boolean): number => {
  const total = bets.reduce((sum, bet) => {
    const stake = Number(bet.stake) || 0;
    const backPL = isWinner(bet) ? (Number(bet.odds) - 1) * stake : -stake;
    return sum + (bet.betOn?.toUpperCase() === 'LAY' ? -backPL : backPL);
  }, 0);
  return Number(total.toFixed(2));
};

/** Number markets: P/L if this number wins. */
export const getNumberExposure = (bets: OpenBet[], selectionId?: string | number): number =>
  getResultPL(bets, (bet) => String(bet.selectionId) === String(selectionId));

/** Odd/even markets have one row for both sides, so it shows the worse result. */
export const getOddEvenExposure = (bets: OpenBet[]): number => {
  const sideBets = bets.filter((bet) => getSide(bet));
  return Math.min(
    getResultPL(sideBets, (bet) => getSide(bet) === 'ODD'),
    getResultPL(sideBets, (bet) => getSide(bet) === 'EVEN')
  );
};
