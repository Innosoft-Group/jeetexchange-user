export type TabKey = 'liveCasino' | 'sportsBook' | 'cricket' | 'bookmakerFancy';

export interface TabConfig {
  key: TabKey;
  label: string;
}

export const tabs: TabConfig[] = [
  { key: 'liveCasino', label: 'LIVE CASINO' },
  // { key: 'sportsBook', label: 'PREMIUM SPORTS BOOK' },
  // { key: 'cricket', label: 'PREMIUM CRICKET' },
  // { key: 'bookmakerFancy', label: 'PREMIUM BOOKMAKER AND FANCY' },
];

export interface DefinitionItem {
  term: string;
  description: string;
}

export type TabBlock =
  | { type: 'heading'; text: string }
  | { type: 'paragraph'; text: string }
  | { type: 'list'; items: string[] }
  | { type: 'definitionList'; items: DefinitionItem[] };

export const liveCasinoBlocks: TabBlock[] = [
  {
    type: 'paragraph',
    text: 'The use of any card counting system, strategy, or technique — whether mental, mechanical, or electronic — is strictly prohibited. This includes, but is not limited to:',
  },
  {
    type: 'definitionList',
    items: [
      {
        term: 'Card Counting',
        description:
          'Tracking the ratio of high to low cards remaining in the shoe to gain a mathematical advantage over the house.',
      },
      {
        term: 'Opposite Betting (Bet Spreading)',
        description:
          'Dramatically increasing or decreasing wager amounts based on perceived deck composition or count-derived advantage.',
      },
      {
        term: 'Wonging (Back-Counting)',
        description:
          'Observing a game without actively playing and entering or joining the table mid-shoe when the count is deemed favorable, or leaving the table when the count turns unfavorable.',
      },
    ],
  },
  {
    type: 'paragraph',
    text: 'Any player found to be engaging in the above practices, or suspected of doing so at the sole discretion of website. The website reserves the right to void bets, or take further action as permitted by applicable gaming regulations.',
  },
];

// Content not yet provided — placeholders until supplied.
export const cricketBlocks: TabBlock[] = [
  {
    type: 'paragraph',
    text: 'Content for Premium Cricket is coming soon.',
  },
];

export const bookmakerFancyBlocks: TabBlock[] = [
  {
    type: 'paragraph',
    text: 'Content for Premium Bookmaker and Fancy is coming soon.',
  },
];
