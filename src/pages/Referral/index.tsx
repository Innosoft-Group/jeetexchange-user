import { BsGift } from 'react-icons/bs';
import { IoShareSocial } from 'react-icons/io5';
import PageHeading from '@/components/common/PageHeading';
import { Icons } from '@/utils/Icons';
import { useAppSelector, useClipboard } from '@/hooks';
import { useIsDemoUser } from '@/hooks/redux';
import { showToastMessage } from '@/helpers';
import { APP_LINK, APP_NAME } from '@/utils/appConfig';

function Referral() {
  const referralCode = useAppSelector((state) => state.user.profile?.referralCode ?? '');
  const isDemoUser = useIsDemoUser();
  const { copy } = useClipboard();

  const referralLink = referralCode
    ? `${APP_LINK}/?mode=register&refCode=${encodeURIComponent(referralCode)}`
    : '';

  const handleCopy = async (value: string, label: string) => {
    if (!value) return;
    const success = await copy(value);
    if (success) showToastMessage('success', `${label} copied to clipboard!`);
  };

  const buildShareMessage = (value: string, type: 'code' | 'link') => {
    const signUpLine =
      type === 'code'
        ? `👉 Sign up using my referral code and start playing today:\n🔑 ${value}\n🌐 ${APP_LINK}`
        : `👉 Sign up using my referral link and start playing today:\n🔗 ${value}`;

    return `🎉 Join ${APP_NAME} – Your Ultimate Betting & Casino Destination! 🎯
Experience the thrill of Sports Betting, Live Casino, Aviator, Slots, Roulette, and more on ${APP_NAME}.
✅ Fast Registration
✅ Secure & Trusted Platform
✅ Instant Deposits & Fast Withdrawals
✅ Exciting Betting Markets & Casino Games
${signUpLine}`;
  };

  const handleShare = (value: string, type: 'code' | 'link') => {
    if (!value) return;
    const message = buildShareMessage(value, type);
    if (navigator.share) {
      navigator.share({ text: message }).catch(() => {});
    } else {
      handleCopy(message, type === 'code' ? 'Referral code' : 'Referral link');
    }
  };

  return (
    <div className="mt-1  md:mx-2 mb-[15px] md:mb-6 font-sans text-sm dark:bg-darkPanelBg bg-white pb-10 shadow-sm rounded-b-[6px]">
      <PageHeading title="Referral" className="text-black dark:text-white" />

      {isDemoUser ? (
        <p className="text-center text-black dark:text-white py-16 px-4">
          Referral program is not available for demo accounts.
        </p>
      ) : (
        <div className="p-3 md:p-6 space-y-6">
          {/* Referral code / link */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <ShareCard
              title="Your Referral Code"
              value={referralCode || '-'}
              onCopy={() => handleCopy(referralCode, 'Referral code')}
              onShare={() => handleShare(referralCode, 'code')}
            />
            <ShareCard
              title="Your Referral Link"
              value={referralLink || '-'}
              onCopy={() => handleCopy(referralLink, 'Referral link')}
              onShare={() => handleShare(referralLink, 'link')}
            />
          </div>
        </div>
      )}
    </div>
  );
}

const ShareCard = ({
  title,
  value,
  onCopy,
  onShare,
}: {
  title: string;
  value: string;
  onCopy: () => void;
  onShare: () => void;
}) => (
  <div className="bg-white dark:bg-darkPanelBg border border-[#fec733] dark:border-[#808080] rounded-[20px] p-3 md:p-4 space-y-3">
    <p className="text-sm font-semibold text-black dark:text-white">{title}</p>

    <div className="h-[44px] bg-[#D9D9D9] border border-[#fec733] dark:border-[#808080] rounded-[10px] px-2.5 flex items-center text-black">
      <span className="truncate">{value}</span>
    </div>

    <div className="flex items-center gap-3">
      <button
        type="button"
        onClick={onCopy}
        style={{ background: 'linear-gradient(180deg, #fec733, #fbac40)' }}
        className="flex-1 text-black text-xs font-semibold px-4 py-2 rounded-[8px] flex items-center justify-center gap-2"
      >
        <Icons.copy size={14} /> COPY
      </button>
      <button
        type="button"
        onClick={onShare}
        style={{ background: 'linear-gradient(180deg, #fec733, #fbac40)' }}
        className="flex-1 text-black text-xs font-semibold px-4 py-2 rounded-[8px] flex items-center justify-center gap-2"
      >
        <IoShareSocial size={14} /> SHARE
      </button>
    </div>
  </div>
);

export default Referral;
