import { showToastMessage } from '@/helpers';
import { RootState } from '@/store';
import { usePlaceBetMutation } from '@/store/api/betPlaceApi';
import { useGetStakeSetQuery } from '@/store/api/stakesApi';
import { setBetDetails, setBetLoading, setBetPL } from '@/store/slices/betSlice';
import { setTriggerId } from '@/store/slices/triggerSlice';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useParams } from 'react-router-dom';
import { useIsDemoUser } from './redux';
import { betSlipPL } from '@/utils/betSlipPL';
const defaultStakes = [
  { label: '100', value: '100' },
  { label: '1000', value: '1000' },
  { label: '5000', value: '5000' },
  // { label: '10000', value: '10000' },
  // { label: '50000', value: '50000' },
  // { label: '100000', value: '100000' },
  // { label: '500000', value: '500000' },
];
const useBetSlip = () => {
  const { eventId } = useParams();
  const dispatch = useDispatch();

  const [isLiveTvOpen, setIsLiveTvOpen] = useState(true);
  const [tab, setTab] = useState<'betSlip' | 'myBets'>('betSlip');
  const [acceptOddsChange, setAcceptOddsChange] = useState(false);

  const betDetails = useSelector((s: RootState) => s.betPlace.betDetails);
  const betPL = useSelector((s: RootState) => s.betPlace.betPL);
  const { rate, stake } = betDetails;
  const { data: stakes, isLoading: stakesLoader } = useGetStakeSetQuery();
  const stakesArr = useMemo(
    () => (stakes?.stakeSet?.length ? stakes.stakeSet.slice(0, 6) : defaultStakes),
    [stakes]
  );

  const [placeBet, { isLoading }] = usePlaceBetMutation();
  const isDemoUser = useIsDemoUser();

  const isLoadingRef = useRef(isLoading);
  useEffect(() => {
    isLoadingRef.current = isLoading;
  }, [isLoading]);

  const estimatedProfit = useMemo(() => {
    if (!rate || !stake) return 0;
    return betSlipPL(betDetails);
  }, [betDetails.betOn, rate, stake]);

  const handlePlaceBet = useCallback(async () => {
    const { min, max, ...betPayload } = betDetails;
    dispatch(setBetLoading(true));
    try {
      const res = await placeBet({
        ...betPayload,
        acceptOddsChange,
      }).unwrap();

      showToastMessage('success', res?.message || 'Bet placed successfully');
      dispatch(setTriggerId(10));
    } catch (err: any) {
      showToastMessage('error', err?.data?.message || 'Failed to place bet');
    } finally {
      dispatch(setBetDetails({}));
      dispatch(setBetPL(0));
      dispatch(setBetLoading(false));
    }
  }, [betDetails, acceptOddsChange, placeBet, dispatch]);

  const handleClear = useCallback(() => {
    dispatch(setBetDetails({ ...betDetails, stake: '' }));
    dispatch(setBetPL(0));
  }, [betDetails, dispatch]);

  const handleReset = useCallback(() => {
    dispatch(setBetDetails({}));
    dispatch(setBetPL(0));
  }, [dispatch]);

  const handleStakeChange = useCallback(
    (value: string) => {
      if (value === '' || /^\d*$/.test(value)) {
        // Strip leading zeros (e.g. typing over a "0" stake gives "05") while
        // keeping a lone "0" so the field doesn't jump to empty mid-typing.
        const normalized = value.length > 1 ? value.replace(/^0+/, '') || '0' : value;

        dispatch(
          setBetDetails({
            ...betDetails,
            stake: normalized,
          })
        );
      }
    },
    [betDetails, dispatch]
  );

  const increaseStake = useCallback(
    (value: number) => {
      dispatch(
        setBetDetails({
          ...betDetails,
          stake: Number(betDetails.stake || 0) + value,
        })
      );
    },
    [betDetails, dispatch]
  );

  const increaseOdds = useCallback(() => {
    const current = Number(betDetails.rate || 0);
    const next = Number((current + 0.01).toFixed(2));

    dispatch(
      setBetDetails({
        ...betDetails,
        rate: next,
      })
    );
  }, [betDetails, dispatch]);

  const decreaseOdds = useCallback(() => {
    const current = Number(betDetails.rate || 0);
    const next = Math.max(0, current - 0.01);

    dispatch(
      setBetDetails({
        ...betDetails,
        rate: Number(next.toFixed(2)),
      })
    );
  }, [betDetails, dispatch]);

  useEffect(() => {
    if (eventId !== String(betDetails.eventId)) {
      dispatch(setBetPL(0));
    }

    // return () =>   { dispatch(setBetDetails({}))};
  }, [eventId, dispatch]);

  useEffect(() => {
    setTab('betSlip');
  }, [betDetails?.rate]);

  useEffect(() => {
    dispatch(setBetPL(0));
  }, [betDetails?.rate, betDetails?.selectionId, betDetails?.betOn, dispatch]);

  // Auto-close the bet slip if "Place Bet" isn't clicked within 15 seconds of opening it.
  useEffect(() => {
    if (!betDetails?.selectionId || !betDetails?.marketId) return;

    const timer = setTimeout(() => {
      if (isLoadingRef.current) return;
      dispatch(setBetDetails({}));
      dispatch(setBetPL(0));
    }, 15000);

    return () => clearTimeout(timer);
  }, [betDetails?.selectionId, betDetails?.marketId, dispatch]);

  return {
    tab,
    setTab,
    acceptOddsChange,
    setAcceptOddsChange,
    setIsLiveTvOpen,

    // redux data
    betDetails,
    betPL,

    isLiveTvOpen,
    isLoading,
    stakesLoader,
    stakesArr,

    isDemoUser,

    // handlers
    handleStakeChange,
    handlePlaceBet,
    handleClear,
    handleReset,
    increaseStake,
    increaseOdds,
    decreaseOdds,
    estimatedProfit,
  };
};

export default useBetSlip;
