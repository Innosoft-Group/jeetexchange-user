import { useMemo } from 'react';
import { useAppDispatch, useIsAuthenticated } from '@/hooks';
import { BetOn } from '@/store/api/betPlaceApi';
import { useGetBooksetCalcQuery, type ExposureResponse } from '@/store/api/booksetApi';
import { setBetDetails } from '@/store/slices/betSlice';
import { Market, Runner } from '@/types/market';
import { toast } from 'react-toastify';

export interface PriceSize {
  price: number;
  size: number;
}

type SelectionId = string;

interface HedgeOption {
  method: 'BACK' | 'LAY';
  selectionId: SelectionId;
  runnerName: string;
  stake: number;
  oddValue: number;
  finalPositions: Record<SelectionId, number>;
  finalProfit: number;
}

interface Candidate {
  method: 'BACK' | 'LAY';
  runner: Runner;
  selectionId: SelectionId;
  odds: number;
  stake: number;
  riskAfter: Record<SelectionId, number>;
}

const round = (v: number) => Math.round(v * 100) / 100;
const epsilon = 0.01;

function buildBook(
  exposureData: ExposureResponse | undefined,
  runners: Runner[],
  marketId?: string
) {
  if (!exposureData?.length || runners.length < 2) return null;

  const runnerIds = new Set(runners.map((r) => String(r.selectionId)));

  const markets = marketId
    ? exposureData.filter((m) => String(m.marketExternalId) === String(marketId))
    : exposureData;

  for (const market of markets) {
    const selections = Array.isArray(market?.selections) ? market.selections : [];
    const matched = selections.filter((s) => runnerIds.has(String(s.selectionId)));

    if (matched.length < 2) continue;

    return matched.reduce(
      (acc: Record<SelectionId, number>, selection) => {
        acc[String(selection.selectionId)] = Number(selection.exposure) || 0;
        return acc;
      },
      {} as Record<SelectionId, number>
    );
  }

  return null;
}

function simulate(
  type: 'BACK' | 'LAY',
  selectionId: SelectionId,
  stake: number,
  odds: number,
  book: Record<SelectionId, number>,
  idA: string,
  idB: string,
  isBookmaker = false
) {
  let a = book[idA] ?? 0;
  let b = book[idB] ?? 0;

  const isA = selectionId === idA;
  const win = isBookmaker ? (odds / 100) * stake : (odds - 1) * stake;

  if (type === 'BACK') {
    isA ? ((a += win), (b -= stake)) : ((b += win), (a -= stake));
  } else {
    isA ? ((a -= win), (b += stake)) : ((b -= win), (a += stake));
  }

  return {
    [idA]: round(a),
    [idB]: round(b),
  };
}

const minRisk = (c: Candidate) => Math.min(...Object.values(c.riskAfter));

// Bookmaker-style markets quote odds as percentages (e.g. 384 = 3.84x)
const isBookmakerMarket = (market?: Market) =>
  (market?.marketType ?? '').toLowerCase().includes('bookmaker') ||
  (market?.marketName ?? '').toLowerCase().includes('bookmaker');

const getOdds = (runner: Runner, isBookmaker: boolean) => {
  // formatRunners() only sets back/lay price-size arrays, not scalar backPrice1/layPrice1 fields.
  const backPrice1 = runner.back?.[runner.back.length - 1]?.price;
  const layPrice1 = runner.lay?.[0]?.price;

  // Decimal odds must be above 1; bookmaker rates are percentages, so any positive value is valid
  const floor = isBookmaker ? 0 : 1;

  return {
    back: Number(backPrice1) > floor ? Number(backPrice1) : null,
    lay: Number(layPrice1) > floor ? Number(layPrice1) : null,
  };
};

function solve(
  runners: Runner[],
  book: Record<SelectionId, number>,
  isBookmaker = false
): HedgeOption | null {
  if (runners.length < 2) return null;

  const [A, B] = runners;
  if (!A || !B) return null;

  const idA = String(A.selectionId);
  const idB = String(B.selectionId);

  const PA = book[idA] ?? 0;
  const PB = book[idB] ?? 0;

  if (Math.abs(PA - PB) <= epsilon) return null;

  const diff = Math.abs(PA - PB);
  const worseIsA = PA < PB;

  const oddsA = getOdds(A, isBookmaker);
  const oddsB = getOdds(B, isBookmaker);

  const candidates: Candidate[] = [];

  const pushCandidate = (
    type: 'BACK' | 'LAY',
    runner: Runner,
    selectionId: string,
    odds: number
  ) => {
    const stake = isBookmaker ? diff / (1 + odds / 100) : diff / odds;
    if (stake <= 0) return;

    const riskAfter = simulate(type, selectionId, stake, odds, book, idA, idB, isBookmaker);

    candidates.push({
      method: type,
      runner,
      selectionId,
      odds,
      stake,
      riskAfter,
    });
  };

  if (worseIsA) {
    if (oddsA.back) pushCandidate('BACK', A, idA, oddsA.back);
    if (oddsB.lay) pushCandidate('LAY', B, idB, oddsB.lay);
  } else {
    if (oddsB.back) pushCandidate('BACK', B, idB, oddsB.back);
    if (oddsA.lay) pushCandidate('LAY', A, idA, oddsA.lay);
  }

  if (!candidates.length) return null;

  // Higher final profit first; on a tie prefer LAY
  const best = [...candidates].sort((a, b) => {
    const profitDiff = minRisk(b) - minRisk(a);
    if (Math.abs(profitDiff) > epsilon) return profitDiff;
    return (a.method === 'LAY' ? 0 : 1) - (b.method === 'LAY' ? 0 : 1);
  })[0];

  if (!best) return null;

  return {
    method: best.method,
    selectionId: best.selectionId,
    runnerName: best.runner.runnerName ?? '',
    stake: round(best.stake),
    oddValue: round(best.odds),
    finalPositions: best.riskAfter,
    finalProfit: round(minRisk(best)),
  };
}

export function useCashout(eventId?: string, marketData?: Market) {
  const dispatch = useAppDispatch();
  const isAuthenticated = useIsAuthenticated();
  const runners = marketData?.runners ?? [];
  const marketId = marketData?.marketId;

  const { data: exposureData } = useGetBooksetCalcQuery(
    {
      eventId: Number(eventId),
    },
    { skip: !isAuthenticated || !eventId }
  );

  const book = useMemo(
    () => buildBook(exposureData, runners, marketId),
    [exposureData, runners, marketId]
  );

  const bestOption = useMemo(() => {
    if (!book || runners.length < 2) return null;
    return solve(runners, book, isBookmakerMarket(marketData));
  }, [book, runners, marketData]);

  const isCashoutAvailable = !!exposureData?.find((book) => book.marketExternalId === marketId);

  const handleCashout = () => {
    if (!eventId || !marketData || !bestOption) {
      toast.error('Cashout not available');
      return;
    }

    const runner = runners.find((r) => String(r.selectionId) === bestOption.selectionId);
    if (!runner) return;

    dispatch(
      setBetDetails({
        eventId: Number(eventId),
        marketId,
        marketName: marketData.marketName,
        marketType: 'NORMAL',
        marketCategory: marketData.marketCategory,
        min: marketData.min ?? marketData.minBetAmount,
        max: marketData.max ?? marketData.maxBetAmount,
        selectionId: bestOption.selectionId,
        runnerName: runner.runnerName,
        rate: bestOption.oddValue,
        betOn: bestOption.method as BetOn,
        position: 0,
        stake: bestOption.stake,
        acceptOddsChange: false,
      })
    );
  };

  return { handleCashout, bestOption, isAuthenticated, isCashoutAvailable };
}
