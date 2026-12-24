export const CASINO_PROVIDERS = [
  'JDB Gaming',
  'Evolution Gaming',
  'Mac88',
  'Smartsoft Gaming',
  'Spribe',
  'Ezugi',
  'Turbo Games',
  'Playtech',
  'Betsoft',
  'Gamzix',
  'BetGames',
  'Evoplay Entertainment',
  'Asia Gaming',
  'Vivo Gaming',
  'KINGMAKER',
  'Royal Gaming',
  'JiLi Gaming',
  'Kingmidas Gaming',
  'Winfinity',
];

// Providers whose sessions are created via the seamless-wallet endpoint
export const SEAMLESS_CASINO_PROVIDERS = ['LiveCasinoSW'];

export type CasinoPageType =
  | 'INDIANPOKER'
  | 'AVIATOR'
  | 'CHICKENROAD'
  | 'LIVECASINO'
  | 'INTCASINO'
  | 'SLOT'
  | 'AURACASINO';

const DEDICATED_PAGE_PROVIDERS: Record<Exclude<CasinoPageType, 'INTCASINO'>, string[]> = {
  INDIANPOKER: ['Mac88', 'Royal Gaming'],
  AVIATOR: ['Spribe'],
  CHICKENROAD: ['Turbo Games'],
  // LIVECASINO: ['Ezugi'],
  LIVECASINO: [
    // 'Ezugi',
    // 'BetGames',
    // 'Evolution Gaming',
    // 'Betsoft',
    // 'Evoplay Entertainment',
    // 'Smartsoft Gaming',
    // 'Gamzix',
    // 'JDB Gaming',
    // 'JiLi Gaming',
    // 'KINGMAKER',
    // 'Kingmidas Gaming',
    // 'Playtech',
    // 'Mac88',
    // 'Royal Gaming',
    // 'Spribe',
    // 'Turbo Games',
    // 'Aura Gaming',
    // 'LiveCasinoSW',
  ],
  SLOT: [
    'BetGames',
    'Evolution Gaming',
    'Betsoft',
    'Evoplay Entertainment',
    'Smartsoft Gaming',
    'Gamzix',
    'JDB Gaming',
    'JiLi Gaming',
    'KINGMAKER',
    'Kingmidas Gaming',
    'Playtech',
  ],
  AURACASINO: ['Aura Gaming'],
};

const dedicatedProviders = new Set(Object.values(DEDICATED_PAGE_PROVIDERS).flat());

export const CASINO_PAGE_PROVIDERS: Record<CasinoPageType, string[]> = {
  ...DEDICATED_PAGE_PROVIDERS,
  INTCASINO: CASINO_PROVIDERS.filter((provider) => !dedicatedProviders.has(provider)),
};

export const CASINO_PAGE_LABELS: Record<CasinoPageType, string> = {
  INDIANPOKER: 'Indian Poker',
  AVIATOR: 'Aviator',
  CHICKENROAD: 'Chicken Road',
  LIVECASINO: 'Live Casino',
  INTCASINO: 'Int. Casino',
  SLOT: 'Slot',
  AURACASINO: 'Aura Casino',
};
