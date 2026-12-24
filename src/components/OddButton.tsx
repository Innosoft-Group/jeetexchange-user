import React, { useEffect, useRef } from 'react';
import clsx from 'clsx';
import { valueFormatter } from '@/helpers';
import { Runner } from '@/types/market';

type ButtonType = 'back' | 'lay';

type OddButtonProps = {
  type: ButtonType;
  price: number | string | undefined | null;
  size?: number | string | undefined | null;
  className?: string;
  disabled?: boolean;
  onClick?: () => void;
  isSelected?: boolean;
  runnersData?: Runner;
  marketId?: string | number;
  oddsCount?: number;
  position?: number | string;
};

const OddButton: React.FC<OddButtonProps> = ({
  type,
  price,
  size = '',
  className,
  disabled,
  isSelected = false,
  onClick = () => {},
  runnersData,
  marketId,
  oddsCount,
  position = 3,
}) => {
  const isEmpty = price === 0 || price === '0' || price === '' || !price;
  const displayPrice = isEmpty ? undefined : Number(price);
  const displaySize = size ? valueFormatter.format(Number(size)) : '';

  const prevPriceRef = useRef<number | null>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (displayPrice == null) return;

    const prevPrice = prevPriceRef.current;
    prevPriceRef.current = displayPrice;

    if (prevPrice == null || prevPrice === displayPrice) return;

    // if (buttonRef.current) {
    //   buttonRef.current.style.background = '#FFD700';
    //   setTimeout(() => {
    //     if (buttonRef.current) buttonRef.current.style.background = '';
    //   }, 500);
    // }
  }, [displayPrice]);

  return (
    <button
      ref={buttonRef}
      disabled={disabled}
      onClick={onClick}
      className={clsx(
        'flex flex-col items-center justify-center rounded-[8px]',
        'h-[28px] flex-1',
        type === 'back' ? 'bg-[#72BBEF]' : 'bg-[#FAA9BA]',
        'focus:outline-none',
        {
          'border-2 border-white shadow-md': isSelected,
          'opacity-50 cursor-not-allowed': disabled,
          'cursor-pointer': !disabled,
        },
        className
      )}
    >
      {isEmpty ? (
        <></>
      ) : (
        // <Icons.lock className="text-white" size={20} />
        <>
          <span className="text-black font-bold text-[12px] md:text-[14px] leading-[14px] shrink-0">
            {displayPrice}
          </span>
          {displaySize && (
            <span className="text-black opacity-60 text-[9px] font-bold shrink-0 leading-[10px]">
              {displaySize}
            </span>
          )}
        </>
      )}
    </button>
  );
};

export default OddButton;
