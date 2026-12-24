export type FancySideDisplay = {
  label: string;
  side: 'back' | 'lay';
};

export type FancyMarketDisplayConfig = {
  sides: FancySideDisplay[];
};

const yesNoSides: FancySideDisplay[] = [
  { label: 'No', side: 'lay' },
  { label: 'Yes', side: 'back' },
];

export const FANCY_MARKET_DISPLAY_CONFIG: Record<string, FancyMarketDisplayConfig> = {
  session: { sides: yesNoSides },
  meter: { sides: yesNoSides },
  khado: { sides: yesNoSides },
  fancy1: { sides: yesNoSides },
  oddeven: {
    sides: [
      { label: 'Odd', side: 'back' },
      { label: 'Even', side: 'back' },
    ],
  },
  cricketcasino: {
    sides: [{ label: 'Back', side: 'back' }],
  },
};

export const DEFAULT_FANCY_MARKET_DISPLAY_CONFIG: FancyMarketDisplayConfig = {
  sides: yesNoSides,
};

export const getFancyMarketDisplayConfig = (gameType?: string): FancyMarketDisplayConfig => {
  const key = gameType?.trim().toLowerCase();
  return (key && FANCY_MARKET_DISPLAY_CONFIG[key]) || DEFAULT_FANCY_MARKET_DISPLAY_CONFIG;
};
