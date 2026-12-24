import { ComponentPropsWithoutRef } from 'react';

interface SecondaryButtonProps extends ComponentPropsWithoutRef<'button'> {
  label: string;
  isActive?: boolean;
}

export default function SecondaryButton({
  label,
  isActive,
  className = '',
  ...props
}: SecondaryButtonProps) {
  return (
    <button {...props} className={`inline-block no-underline ${className}`}>
      <div
        className={`px-4 py-1.5 rounded-[20px] border font-semibold text-xs flex items-center justify-center transition-colors ${
          isActive
            ? 'border-[#fec733] text-white'
            : 'border-[#d9d9d9] dark:border-[#808080] bg-white dark:bg-transparent text-black dark:text-white'
        }`}
        style={isActive ? { background: 'linear-gradient(180deg, #fec733, #253926)' } : {}}
      >
        <span className="relative z-10 leading-[18px]">{label}</span>
      </div>
    </button>
  );
}
