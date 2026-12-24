export type BetOn = 'BACK' | 'LAY';
export type MarketType = 'NORMAL' | 'FANCY' | 'PREMIUM' | 'session';

export interface BetPlaceRequest {
  eventId: number;
  marketId: string;
  marketName: string;
  marketType: MarketType;
  marketCategory: string;
  selectionId: string;
  runnerName: string;
  stake: number;
  rate: number;
  fancyPercentage: number;
  betOn: BetOn;
  acceptOddsChange?: boolean; // optional
  min?: string | number;
  max?: string | number;
}
export interface BetSelection {
  eventId?: number | null;
  marketId?: string | null;
  marketName?: string | null;
  marketCategory?: string | null;
  marketType?: 'NORMAL' | 'FANCY' | 'PREMIUM';
  selectionId?: string | null;
  runnerName?: string | null;
  rate?: number | null;
  betOn?: string | null;
  minBet?: number | null;
  maxBet?: number | null;
  fancyPercentage?: number;
}

export interface BetState {
  selectedBet: BetSelection | null;
  stake: number;
  acceptOddsChange: boolean | null;
}
