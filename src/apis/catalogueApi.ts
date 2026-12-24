import apiSlice from '@/store/api/apiSlice';

export interface CatalogueItem {
  id: string;
  externalId: string;
  competitionId: number;
  competitionName?: string;
  eventName: string;
  inplay: boolean;
  sport: string;
  startTime: string;
  status: string;
  markets?: any;
  fancyMarkets?: any;
  premiumMarket?: any;
  [key: string]: any;
}

export interface Market {
  [key: string]: any;
}

export interface FancyMarket {
  marketId: string;
  marketName: string;
  [key: string]: any;
}

export interface ExtraMarket {
  marketId: string;
  marketName: string;
  [key: string]: any;
}

interface ApiResponse {
  // betConfig: BetConfig;
  catalogue: CatalogueItem;
  message: string;
  success: boolean;
}

export const catalogueApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    getCatalogueByEventId: builder.query<
      ApiResponse,
      { eventId: number; sport?: string; search?: string; inplay?: string; matchTime?: string }
    >({
      query: ({ eventId, sport, search, inplay, matchTime }) => {
        const params = new URLSearchParams();

        if (sport) params.append('sport', sport);
        if (search) params.append('search', search);
        if (inplay) params.append('inplay', inplay);
        if (matchTime) params.append('matchTime', matchTime);

        const queryString = params.toString();
        return {
          url: `/catalogue/${eventId}${queryString ? `?${queryString}` : ''}`,
          method: 'GET',
        };
      },
    }),
  }),
});

export const { useGetCatalogueByEventIdQuery } = catalogueApi;
