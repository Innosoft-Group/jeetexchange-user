import React, { useEffect, useRef } from 'react';
import clsx from 'clsx';
import { Runner } from '@/types/market';
import { valueFormatter } from '@/helpers';
import { Icons } from '@/utils/Icons';

type ButtonType = 'back' | 'lay';

type InnerOddButtonProps = {
  context?: 'inner' | 'outer';
  marketId?: string | number;
  runnersData?: Runner;
  oddsCount?: number;
  type: ButtonType;
  price: number | string | undefined | null;
  size?: number | string | undefined | null;
  position?: number | string;
  className?: string;
  disabled?: boolean;
  onClick?: () => void;
  isSelected?: boolean;
};

const InnerOddButton: React.FC<InnerOddButtonProps> = ({
  context,
  marketId,
  runnersData,
  type,
  price,
  size = '',
  position = 3,
  className,
  disabled,
  isSelected = false,
  onClick = () => {},
}) => {
  const selectionId = runnersData?.selectionId;
  const runnerId = runnersData?.runnerId;

  const uniqueId = selectionId ?? (runnerId && marketId ? `${runnerId}:${marketId}` : undefined);

  const isEmpty = price === 0 || price === '0' || price === '' || !price;
  const displayPrice = isEmpty ? undefined : Number(price);
  const displaySize = size ? valueFormatter.format(Number(size)) : '';

  const prevPriceMapRef = useRef<Record<string, number>>({});
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!uniqueId) return;
    if (displayPrice == null) return;

    if (context === 'outer') return;

    const prevPrice = prevPriceMapRef.current[uniqueId];

    if (prevPrice == null) {
      prevPriceMapRef.current[uniqueId] = displayPrice;
      return;
    }

    if (prevPrice !== displayPrice) {
      buttonRef.current?.classList.add('!bg-yellow-300');
      setTimeout(() => {
        buttonRef.current?.classList.remove('!bg-yellow-300');
      }, 400);
    }

    prevPriceMapRef.current[uniqueId] = displayPrice;
  }, [displayPrice, uniqueId, context]);

  return (
    <button
      ref={buttonRef}
      disabled={disabled || isEmpty}
      onClick={onClick}
      className={clsx(
        // Base styles
        'rounded-[8px] flex flex-col items-center justify-center gap-1 h-10 shrink-0 w-[65px]',

        // Background colors based on position
        {
          [type === 'back' ? 'bg-[#D7E8F4]' : 'bg-[#F6E6EA]']: position === 3,
          [type === 'back' ? 'bg-[#B7D5EB]' : 'bg-[#EFD3D9]']: position === 2,
          [type === 'back' ? 'bg-[#72BBEF]' : 'bg-[#FAA9BA]']: position === 1,
        },

        // Display size
        { 'flex-col': displaySize },

        'transition-all duration-200 ease-in-out',
        '',
        'active:scale-95',

        // Border effects
        'border-2 border-transparent',
        '',

        // Ring effect on focus
        'focus:outline-none focus:ring-2 focus:ring-white/50 focus:ring-offset-2 focus:ring-offset-transparent',

        // Selected state
        {
          'border-white shadow-lg scale-105': isSelected,
          '': !isSelected && !disabled,
        },

        // Disabled state
        {
          'opacity-50 cursor-not-allowed': disabled,
          'cursor-pointer': !disabled,
        },

        className
      )}
    >
      {isEmpty ? (
        <p className="text-black font-bold">-</p>
      ) : (
        <>
          <span className="text-black font-bold text-[12px] md:text-[14px] leading-[12px] tracking-[0.15px] shrink-0">
            {displayPrice}
          </span>
          <span className="text-black  text-[10px] font-black shrink-0 leading-[12px] tracking-[0.15px]">
            {displaySize}
          </span>
        </>
      )}
    </button>
  );
};

export default InnerOddButton;
