import React, { useState } from 'react';
import { useAppDispatch, useAppSelector, useIsAuthenticated } from '@/hooks';
import { useGetUserProfileQuery } from '@/store/api/userApi';

import { FaCircleInfo } from 'react-icons/fa6';
import { cn } from '@/utils';

import { resetBetDetails } from '@/store/slices/betSlice';
import { toast } from 'react-toastify';
import {
  useGetOneClickBettingQuery,
  useSaveOneClickBettingMutation,
} from '@/store/api/oneClickBettingApi';
import {
  setDefaultAmount,
  setIsOneClickOn,
  setOneClickField,
} from '@/store/slices/oneClickBetSlice';

const OneClickBettingSection = ({ className }: { className?: string }) => {
  const [isEditMode, setIsEditMode] = useState(false);
  const dispatch = useAppDispatch();

  const isAuthenticated = useIsAuthenticated();
  const { data: userProfile } = useGetUserProfileQuery(undefined, { skip: !isAuthenticated });
  const userId = userProfile?.id;
  const { isOneClickOn, config, defaultAmount } = useAppSelector((state) => state.oneClickBet);
  const stakes = [config.firstField, config.secondField, config.thirdField];
  const selectedStakeIndex = Math.max(
    stakes.findIndex((value) => value === defaultAmount),
    0
  );

  useGetOneClickBettingQuery(userId ?? '', {
    skip: !isAuthenticated || !userId,
  });
  const [saveOneClickBetting, { isLoading: isSaving }] = useSaveOneClickBettingMutation();

  const handleStakeChange = (index: number, value: string) => {
    const digitsOnly = value.replace(/\D/g, '');
    const normalized = digitsOnly.length > 1 ? digitsOnly.replace(/^0+/, '') || '0' : digitsOnly;
    const fieldMap = ['firstField', 'secondField', 'thirdField'] as const;
    dispatch(setOneClickField({ field: fieldMap[index]!, value: normalized }));
  };

  const toggleOneClick = () => {
    if (isOneClickOn) {
      setIsEditMode(false);
    }

    dispatch(setIsOneClickOn(!isOneClickOn));
    dispatch(resetBetDetails());
  };

  const handleEditOrSave = async () => {
    if (!isEditMode) {
      setIsEditMode(true);
      return;
    }

    if (!userId) {
      toast.error('User not found');
      return;
    }

    try {
      const response = await saveOneClickBetting({
        firstField: config.firstField,
        secondField: config.secondField,
        thirdField: config.thirdField,
      }).unwrap();

      toast.success(response?.message || 'One click betting saved');
      setIsEditMode(false);
    } catch (error) {
      toast.error('Failed to save one click betting');
      console.error('Failed to save one click betting', error);
    }
  };

  return (
    <div className={cn('rounded-t-md overflow-hidden', className)}>
      <div
        style={{ background: 'linear-gradient(#fec733, #fbac40)' }}
        className="flex items-center justify-between gap-2 px-1 h-[30px] text-black dark:text-white"
      >
        <div className="flex items-center justify-between w-full gap-1.5">
          <span className="text-[13px] font-bold whitespace-nowrap">1 Click Betting</span>
          <button
            type="button"
            onClick={toggleOneClick}
            className={`relative inline-flex h-5 w-10 items-center rounded-full transition-colors duration-300 ${
              isOneClickOn ? 'bg-green-500' : 'bg-gray-400'
            }`}
          >
            <span
              className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform duration-300 ${
                isOneClickOn ? 'translate-x-5' : 'translate-x-0.5'
              }`}
            />
          </button>
        </div>
      </div>

      <div className="flex items-center justify-between gap-1 px-1 py-1 bg-white dark:bg-darkPanelBg">
        <div className="flex gap-1">
          {stakes.map((value, index) => {
            const isSelected = index === selectedStakeIndex;
            return (
              <input
                key={index}
                type={isEditMode ? 'text' : 'button'}
                value={value}
                onChange={(e) => handleStakeChange(index, e.target.value)}
                onClick={() => dispatch(setDefaultAmount(value))}
                readOnly={!isEditMode}
                inputMode="numeric"
                className={`w-[48px] min-[350px]:w-[54px] outline-none py-0.5 text-[12px] font-semibold rounded transition-colors ${
                  isEditMode
                    ? `border border-black/20 dark:border-white/30 pl-1 ${
                        isSelected ? 'bg-[#1f2c38] text-white' : 'bg-[#1f2c38] text-white'
                      }`
                    : `cursor-pointer active:scale-95 ${
                        isSelected
                          ? 'bg-[#FEC733] text-black'
                          : ' text-black dark:text-white border-2 border-[#FEC733]'
                      }`
                }`}
              />
            );
          })}
        </div>
        <button
          type="button"
          onClick={handleEditOrSave}
          disabled={isSaving}
          className="bg-[#008004] hover:bg-[#219653] active:scale-95 text-white px-[9px]  text-[12px] font-semibold rounded border border-[#008004] disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isSaving ? 'Saving...' : isEditMode ? 'Save' : 'Edit'}
        </button>
      </div>
    </div>
  );
};

export default React.memo(OneClickBettingSection);
