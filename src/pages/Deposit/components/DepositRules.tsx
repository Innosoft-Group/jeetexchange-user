import { Icons } from '@/utils/Icons';
import { useState } from 'react';

const DepositRules = () => {
  const [isOpen, setIsOpen] = useState<boolean>(true);
  const rules = [
    'Deposit money only in the below available accounts to get the fastest credits and avoid possible delays.',
    'Deposits made 45 minutes after the account removal from the site are valid & will be added to their wallets.',
    'Site is not responsible for money deposited to Old, Inactive or Closed accounts.',
    'After deposit, add your UTR and amount to receive balance.',
    'NEFT receiving time varies from 40 minutes to 2 hours.',
  ];
  return (
    <div
      className={`px-[7px] md:px-[11px] bg-white dark:bg-darkPanelBg border border-[#fec733] dark:border-[#808080] ${isOpen ? 'rounded-[10px]' : 'rounded-full'}`}
    >
      <div
        onClick={() => setIsOpen((prev) => !prev)}
        className="py-[7px] md:py-[11px] w-full text-sm font-bold leading-[14px] flex items-center justify-between text-black dark:text-white cursor-pointer"
      >
        <span>Rules and Regulations for Deposit</span>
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

export default DepositRules;
