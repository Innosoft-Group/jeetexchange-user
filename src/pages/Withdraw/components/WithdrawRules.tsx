import { Icons } from '@/utils/Icons';
import { useState } from 'react';

const WithdrawRules = () => {
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const rules = [
    'Withdrawal of funds is subject to the approval of the admin.',
    'The bonus wallet amount cannot be withdrawn using this form.',
    'Do not place a withdraw request without betting with the deposited amount. Such activity may be identified as suspicious.',
    'If multiple users use the same withdrawal account, all linked users will be blocked.',
    'Maximum withdrawal processing time is 45 minutes. Raise a complaint only after that.',
  ];
  return (
    <div
      className={`m-2 px-[7px] md:px-[11px] bg-white dark:bg-darkPanelBg border border-[#fec733] dark:border-[#808080] ${isOpen ? 'rounded-[10px]' : 'rounded-full'}`}
    >
      <div
        onClick={() => setIsOpen((prev) => !prev)}
        className="py-[7px] md:py-[11px] text-sm font-bold leading-[14px] flex items-center justify-between text-black dark:text-white cursor-pointer"
      >
        <span>Rules and Regulations for Withdrawal</span>
        <button
          className="rounded-full h-6 w-6 flex items-center justify-center"
          style={{ background: 'linear-gradient(180deg, #fec733, #253926)' }}
        >
          <Icons.chevronUp className={`h-4 w-4 text-white ${isOpen ? 'rotate-180' : 'rotate-0'}`} />
        </button>
      </div>
      {isOpen && (
        <div className="text-sm font-medium border-t border-[#fec733] dark:border-[#808080] py-[7px] md:py-[11px] text-black dark:text-white space-y-[7px] md:space-y-[11px]">
          {rules.map((rule, i) => (
            <div key={i}>
              <span className="pr-1.5">{i + 1}</span> {rule}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default WithdrawRules;
