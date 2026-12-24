import { useCallback } from 'react';
import { toast } from 'react-toastify';
import { useAppDispatch, useAppSelector } from '@/hooks/redux';
import { usePlaceBetMutation } from '@/store/api/betPlaceApi';
import { setBetLoading } from '@/store/slices/betSlice';
import { setTriggerId } from '@/store/slices/triggerSlice';
import { showToastMessage } from '@/helpers';

/**
 * Places a bet immediately at the currently selected one-click stake,
 * bypassing the bet slip. Callers should fall back to the normal
 * setBetDetails flow when `isOneClickOn` is false.
 */
export const useOneClickBet = () => {
  const dispatch = useAppDispatch();
  const isOneClickOn = useAppSelector((s) => s.oneClickBet.isOneClickOn);
  const defaultAmount = useAppSelector((s) => s.oneClickBet.defaultAmount);
  const [placeBet, { isLoading }] = usePlaceBetMutation();

  const placeOneClickBet = useCallback(
    async (betPayload: Record<string, unknown>) => {
      if (isLoading) return;

      const stake = Number(defaultAmount);
      if (!stake) {
        showToastMessage('error', 'Please set a valid one click stake');
        return;
      }

      dispatch(setBetLoading(true));
      const toastId = toast.loading('Placing bet...');
      try {
        const res = await placeBet({
          ...betPayload,
          stake,
          acceptOddsChange: false,
        } as any).unwrap();

        toast.update(toastId, {
          render: res?.message || 'Bet placed successfully',
          type: 'success',
          isLoading: false,
          autoClose: 3000,
        });
        dispatch(setTriggerId(10));
      } catch (err: any) {
        toast.update(toastId, {
          render: err?.data?.message || 'Failed to place bet',
          type: 'error',
          isLoading: false,
          autoClose: 3000,
        });
      } finally {
        dispatch(setBetLoading(false));
      }
    },
    [defaultAmount, isLoading, placeBet, dispatch]
  );

  return { isOneClickOn, placeOneClickBet };
};

export default useOneClickBet;
