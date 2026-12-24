import { BetPlaceRequest } from '@/types/betPlace';

export const getDeltaExposure = (
  selectionId: number | string,
  marketId: number | string | undefined,
  betDetails: BetPlaceRequest
): number => {
  const bet = betDetails;
  if (!bet || bet.marketId !== marketId) return 0;

  const isSameSelection = bet.selectionId == selectionId;
  const isBack = bet.betOn === 'BACK';
  const stake = betDetails?.stake || 0;

  /* ---------- BOOKMAKER ---------- */
  if (bet.marketCategory === 'BOOKMAKER') {
    if (isSameSelection) {
      const value = ((bet.rate || 0) / 100) * stake;
      return isBack ? value : -value;
    }
    return isBack ? -stake : stake;
  }

  /* ---------- NORMAL ---------- */
  if (bet.marketType === 'NORMAL') {
    if (isSameSelection) {
      const value = ((bet.rate || 0) - 1) * stake;
      return isBack ? value : -value;
    }
    return isBack ? -stake : stake;
  }

  /* ---------- FANCY / OTHER ---------- */
  if (isSameSelection) {
    const value = ((bet.fancyPercentage || 0) / 100) * stake;
    // return isBack ? value : -value;
    return 0;
  }

  return 0;
};
// config/tenantConfig.js

const MAIN_DOMAIN = import.meta.env.VITE_APP_NAME;

export function getTenantConfig() {
  const hostname = window.location.hostname; // e.g. "user.com" or "subuser.com"

  const isMainDomain = hostname === MAIN_DOMAIN || hostname === `www.${MAIN_DOMAIN}`;

  return {
    isMainDomain,
    isSubDomain: !isMainDomain,
    hostname,
    features: {
      showRegister: isMainDomain,
      showForgotPassword: isMainDomain,
      showContactDetails: isMainDomain,
      showDeposit: isMainDomain,
      showWithdraw: isMainDomain,
    },
  };
}
export const formatFixture = (name: string, startTime: string, marketName?: string) => {
  const time = new Date(startTime).toLocaleTimeString('en-IN', {
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
  });

  const cleanedName = name.replace(/\s\d{1,2}(st|nd|rd|th)\s\w+/i, '');

  const isPlaceMarket = marketName?.toLowerCase() === 'to be placed';

  return `(${time}) ${cleanedName}${isPlaceMarket ? ' (Place)' : ''}`;
};
