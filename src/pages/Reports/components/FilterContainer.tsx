import clsx from 'clsx';

interface FilterItemProps {
  label: string;
  children: React.ReactNode;
  fullWidth?: boolean;
}

export const FilterItem = ({ label, children, fullWidth }: FilterItemProps) => {
  return (
    <div
      className={clsx(
        'flex gap-x-3 gap-y-1 flex-col md:flex-row md:items-center',
        fullWidth && 'max-md:w-full'
      )}
    >
      <p className="max-md:px-1 text-xs font-semibold">{label}</p>
      {children}
    </div>
  );
};

export const FilterContainer = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className=" p-2 md:p-5 flex items-center flex-wrap justify-end flex-col md:flex-row gap-x-3 gap-y-2">
      {children}
    </div>
  );
};
