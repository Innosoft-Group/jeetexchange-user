import CryptoWithdrawForm from './CryptoWithdrawForm';
import { RootState } from '@/store';
import { useGetCryptoAccountsQuery } from '@/store/api/withdrawApi';
import { useSelector } from 'react-redux';

function CryptoAccountList() {
  const { data } = useGetCryptoAccountsQuery();
  const cryptoWallets = data?.wallets ?? [];
  const balanceInfo = useSelector((s: RootState) => s.wallet);
  const { mainBalance, lockedAmount, exposure } = balanceInfo;
  const withdrawableBalance = mainBalance - lockedAmount + exposure;

  return (
    <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-3 md:gap-4 p-2 md:p-3 text-black dark:text-white">
      {cryptoWallets.map((wallet) => {
        const { walletAddress, id, qrImage, network } = wallet;
        return (
          <CryptoWithdrawForm
            key={id}
            id={id}
            walletAddress={walletAddress}
            min={Number(1)}
            max={Number(withdrawableBalance)}
            conversionRate={Number(network?.paymentOptions?.[0]?.usdRate)}
            cryptoLabel={network?.paymentOptions?.[0]?.displayName}
            qrImage={qrImage}
          />
        );
      })}
    </div>
  );
}

export default CryptoAccountList;
