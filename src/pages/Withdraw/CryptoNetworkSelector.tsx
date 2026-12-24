import { useState } from 'react';
import { ChevronDown, NetworkIcon } from 'lucide-react';
import { useGetCryptoNetworkQuery } from '@/store/api/withdrawApi';
import { CryptoNetwork } from '@/types/withdraw';

interface CryptoNetworkSelectProps {
  value: CryptoNetwork | null;
  onChange: (wallet: CryptoNetwork) => void;
  compact?: boolean;
}

const CryptoNetworkSelect = ({ value, onChange, compact = false }: CryptoNetworkSelectProps) => {
  const { data } = useGetCryptoNetworkQuery();
  const networkData: CryptoNetwork[] = data?.data ?? [];

  const [isOpen, setIsOpen] = useState(false);
  const iconSize = compact ? 16 : 24;

  return (
    <div>
      <label
        className={`block text-black dark:text-white font-medium ${compact ? 'text-[12px] sm:text-sm mb-1.5' : 'text-sm mb-3'}`}
      >
        Select Network
      </label>

      <div className="relative">
        {/* Trigger */}
        <button
          type="button"
          onClick={() => setIsOpen((p) => !p)}
          className={`w-full bg-white dark:bg-transparent border border-[#fec733] dark:border-[#808080] rounded-lg flex items-center justify-between transition-colors ${compact ? 'px-3 py-2' : 'px-4 py-3'}`}
        >
          {value ? (
            <div className={`flex items-center ${compact ? 'gap-2' : 'gap-3'}`}>
              <NetworkIcon type={value.type} size={iconSize} />
              <div className="text-left">
                <div
                  className={`text-black dark:text-white font-medium ${compact ? 'text-[12px] sm:text-sm' : ''}`}
                >
                  {value.paymentOptions?.[0]?.displayName}
                </div>
                <div className={`text-black dark:text-white ${compact ? 'text-[10px]' : 'text-xs'}`}>
                  {value.name}
                </div>
              </div>
            </div>
          ) : (
            <span className={`text-black dark:text-white ${compact ? 'text-[12px] sm:text-sm' : ''}`}>
              Select a network
            </span>
          )}

          <ChevronDown
            className={`text-black dark:text-white transition-transform ${compact ? 'w-4 h-4' : 'w-5 h-5'} ${isOpen ? 'rotate-180' : ''}`}
          />
        </button>

        {/* Dropdown */}
        {isOpen && (
          <div className="absolute top-full left-0 right-0 mt-2 bg-white dark:bg-darkPanelBg border border-[#fec733] dark:border-[#808080] rounded-lg shadow-xl z-50 overflow-hidden">
            {networkData.map((wallet) => {
              const active = value?.id === wallet.id;

              return (
                <button
                  key={wallet.id}
                  type="button"
                  onClick={() => {
                    onChange(wallet);
                    setIsOpen(false);
                  }}
                  className={`w-full flex items-center hover:bg-black/5 dark:hover:bg-white/10 transition-colors ${compact ? 'px-3 py-2 gap-2' : 'px-4 py-3 gap-3'} ${
                    active ? 'border-l-4 border-[#fec733]' : ''
                  }`}
                >
                  <NetworkIcon type={wallet.type} size={iconSize} />

                  <div className="text-left flex-1">
                    <div
                      className={`text-black dark:text-white font-medium ${compact ? 'text-[12px] sm:text-sm' : 'text-sm'}`}
                    >
                      {wallet.paymentOptions?.[0]?.displayName}
                    </div>
                    <div
                      className={`text-gray-500 dark:text-gray-400 ${compact ? 'text-[10px]' : 'text-xs'}`}
                    >
                      {wallet.name}
                    </div>
                  </div>

                  {active && <div className="w-2 h-2 rounded-full bg-[#fec733]" />}
                </button>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export default CryptoNetworkSelect;
