import clsx from 'clsx';
import React from 'react';
interface EmptyStateProps {
  message?: string;
  className?: string;
  boxClassName?: string;
}
const EmptyState = ({
  message = 'No account has been added yet.',
  className = '',
  boxClassName = '',
}) => {
  return (
    <div className={clsx('rounded-full p-2.5 xs:p-4', className)}>
      <div
        className={clsx(
          'text-center p-2 xs:p-4 border border-dashed border-[#fec733] dark:border-[#808080] rounded-xl h-[60px] xs:h-[80px] text-15 xs:text-lg md:text-xl xl:text-2xl font-semibold flex items-center justify-center bg-white dark:bg-darkPanelBg text-black dark:text-white',
          boxClassName
        )}
      >
        {message}
      </div>
    </div>
  );
};

export default EmptyState;
