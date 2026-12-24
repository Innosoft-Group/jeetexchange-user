import { useState, useRef, useEffect } from 'react';
import dayjs, { Dayjs } from 'dayjs';
import { Icons } from '@/utils/Icons';

const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

type Props = {
  className?: string;
  inputClassName?: string;
  selectedDate: Dayjs | null;
  setSelectedDate: (date: Dayjs | null) => void;
  align?: 'left' | 'right';
  minDate?: Dayjs;
  maxDate?: Dayjs;
};

export default function CustomDatePicker({
  className,
  inputClassName,
  selectedDate,
  setSelectedDate,
  align,
  minDate,
  maxDate,
}: Props) {
  const [position, setPosition] = useState<'left' | 'right'>('right');
  const [open, setOpen] = useState(false);
  const [currentMonth, setCurrentMonth] = useState(dayjs());

  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: any) => {
      if (ref.current && !ref.current.contains(e.target)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);
  useEffect(() => {
    if (!open || !ref.current) return;

    // 🔴 if align is provided → force it
    if (align) {
      setPosition(align);
      return;
    }

    // ✅ fallback to auto logic
    const rect = ref.current.getBoundingClientRect();
    const popupWidth = 280;
    const viewportWidth = window.innerWidth;

    const spaceRight = viewportWidth - rect.right;
    const spaceLeft = rect.left;

    if (spaceRight < popupWidth && spaceLeft > popupWidth) {
      setPosition('left');
    } else {
      setPosition('right');
    }
  }, [open, align]);

  const startOfMonth = currentMonth.startOf('month');
  const endOfMonth = currentMonth.endOf('month');
  const prevMonth = currentMonth.subtract(1, 'month');
  const nextMonth = currentMonth.add(1, 'month');

  const startDay = startOfMonth.day();
  const totalDays = endOfMonth.date();
  const canGoPrev =
    !minDate ||
    prevMonth.endOf('month').isSame(minDate, 'month') ||
    prevMonth.endOf('month').isAfter(minDate, 'month');
  const canGoNext =
    !maxDate ||
    nextMonth.startOf('month').isSame(maxDate, 'month') ||
    nextMonth.startOf('month').isBefore(maxDate, 'month');

  const generateDays = () => {
    const arr = [];

    for (let i = 0; i < startDay; i++) arr.push(null);
    for (let i = 1; i <= totalDays; i++) {
      arr.push(dayjs(currentMonth).date(i));
    }

    return arr;
  };

  return (
    <div className="relative" ref={ref}>
      {/* INPUT */}
      <div className={`relative md:max-w-[160px] ${className}`}>
        <input
          readOnly
          value={selectedDate ? selectedDate.format('DD/MM/YYYY') : ''}
          onClick={() => setOpen(!open)}
          placeholder="Select Date"
          className={`w-full pl-4 pr-5  rounded-full
               bg-[#0B0F1A] text-white text-sm font-bold
               border border-white
               focus:outline-none cursor-pointer flex items-center h-[30px] ${inputClassName}`}
        />

        {/* Calendar Icon */}
        <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none">
          <Icons.calendar />
        </div>
      </div>

      {/* POPUP */}
      {open && (
        <div
          className={`absolute mt-3 z-[200] bg-gray-50 rounded-2xl p-2.5 shadow-2xl 
                w-[280px] max-w-[calc(100vw-16px)] overflow-hidden ${position === 'right' ? 'right-0' : 'left-0'}`}
        >
          {/* HEADER */}
          <div className="flex items-center justify-between mb-4">
            <button
              onClick={() => canGoPrev && setCurrentMonth(prevMonth)}
              disabled={!canGoPrev}
              className="w-10 h-10 bg-[#E4E8ED] text-gray-700 rounded-md flex items-center justify-center disabled:opacity-40 disabled:cursor-not-allowed"
            >
              <Icons.chevronBack />
            </button>

            <h2 className="font-semibold tracking-wide text-gray-800">
              {currentMonth.format('MMMM YYYY').toUpperCase()}
            </h2>

            <button
              onClick={() => canGoNext && setCurrentMonth(nextMonth)}
              disabled={!canGoNext}
              className="w-10 h-10 bg-[#E4E8ED] text-gray-700 rounded-md flex items-center justify-center disabled:opacity-40 disabled:cursor-not-allowed"
            >
              <Icons.chevronForward />
            </button>
          </div>

          {/* DAYS HEADER */}
          <div className="grid grid-cols-7 text-center text-[13px] text-blue-200 mb-2">
            {days.map((d) => (
              <div key={d}>{d}</div>
            ))}
          </div>

          {/* DATES */}
          <div className="grid grid-cols-7 gap-y-1 text-center">
            {generateDays().map((date, i) => {
              if (!date) return <div key={i}></div>;

              const isSelected = selectedDate?.isSame(date, 'day');
              const isDisabled =
                (minDate && date.isBefore(minDate, 'day')) ||
                (maxDate && date.isAfter(maxDate, 'day'));

              return (
                <button
                  key={i}
                  onClick={() => {
                    if (isDisabled) return;
                    setSelectedDate(date); // now comes from props
                    setOpen(false);
                  }}
                  disabled={isDisabled}
                  className={`w-9 h-8 mx-auto rounded-md flex items-center justify-center text-[13px]
                    ${
                      isDisabled
                        ? 'text-gray-300 cursor-not-allowed'
                        : isSelected
                          ? 'bg-[#DAE9FF] text-gray-800'
                          : 'text-gray-800 hover:bg-[#F1F3F6]'
                    }
                  `}
                >
                  {date.date()}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
