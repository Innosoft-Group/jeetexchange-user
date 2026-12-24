import { BetPlaceRequest } from '@/types/betPlace';

export const betSlipPL = (betDetails: Partial<BetPlaceRequest>): number => {
  const { marketName, marketType, marketCategory, betOn, stake, rate, fancyPercentage } =
    betDetails;
  console.log(betDetails, 'betDetails');
  const isBookmaker =
    marketType?.toUpperCase() === 'NORMAL' && (marketName ?? '').toLowerCase().includes('bookmaker');

  if (betOn === 'BACK') {
    const fancyCategory = marketCategory?.toLowerCase();
    if (
      marketType === 'FANCY' &&
      fancyCategory !== 'fancy1' &&
      fancyCategory !== 'oddeven' &&
      fancyCategory !== 'cricketcasino'
    ) {
      return Number(((fancyPercentage || 0) * Number(stake) * 0.01).toFixed(2));
    }
    if (isBookmaker) {
      return Number((((rate || 0) / 100) * Number(stake)).toFixed(2));
    }
    return Number((((rate || 0) - 1) * Number(stake)).toFixed(2));
  }

  return Number(stake ?? 0);
};
