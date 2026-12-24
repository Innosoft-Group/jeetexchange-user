import { useGetBooksetCalcQuery } from '@/store/api/booksetApi';
import { useSelector } from 'react-redux';
import { RootState } from '@/store';
import { useParams } from 'react-router-dom';
import { getDeltaExposure } from '@/utils/helper';
import { useIsAuthenticated } from './redux';

export const useMarketExposureData = (marketId?: string) => {
  const { eventId } = useParams();
  const isAuthenticated = useIsAuthenticated();

  const {
    data: booksetData,
    isLoading,
    isFetching,
  } = useGetBooksetCalcQuery(
    {
      eventId: Number(eventId),
    },
    { skip: !isAuthenticated || !eventId }
  );
  const betDetails = useSelector((s: RootState) => s.betPlace.betDetails);
  // Get Market Bookset Using MarketId
  const marketBookset = booksetData?.find((item) => item?.marketExternalId == marketId);

  // Get Exposure From Selection Id
  const getBooksetBySelectionId = (id: number | string) => {
    const data = marketBookset?.selections?.find((item) => item?.selectionId == id);
    return (data?.exposure || 0) + getDeltaExposure(id, marketId, betDetails);
  };
  return {
    isLoading: isLoading || isFetching,
    marketBookset,
    getBooksetBySelectionId,
  };
};
