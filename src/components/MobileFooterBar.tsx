import { NavLink } from 'react-router-dom';
import { Icons } from '@/utils/Icons';

const navItems = [
  { id: 1, title: 'Casino', path: '/LIVECASINO', imgUrl: '/images/sidebar/casino-icon.png' },
  { id: 2, title: 'Sports', path: '/sports/cricket', imgUrl: '/images/sidebar/sports-icon.png' },
  { id: 3, title: 'Home', path: '/', isHome: true },
  { id: 4, title: 'Inplay', path: '/inplay', imgUrl: '/images/sidebar/inplay-icon.png' },
  { id: 5, title: 'Bet History', path: '/bet-history', imgUrl: '/images/profile/bet-history.svg' },
];

const labelClass = (isActive: boolean) =>
  `text-[11px] leading-none font-semibold whitespace-nowrap ${
    isActive ? 'text-[#FBAC40]' : 'text-white/85'
  }`;

const MobileFooterBar = () => {
  return (
    <nav
      className="fixed bottom-0 inset-x-0 z-[997] md:hidden bg-[#18162A] rounded-t-[20px] border-t border-[#FBAC40]/40 shadow-[0_-4px_14px_rgba(0,0,0,0.35)]"
      style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}
    >
      <ul className="grid grid-cols-5 h-16">
        {navItems.map((item) => (
          <li key={item.id} className="flex">
            {item.isHome ? (
              <NavLink
                to={item.path}
                end
                className="relative flex flex-1 flex-col items-center justify-end pb-2"
              >
                {({ isActive }) => (
                  <>
                    <span
                      className={`absolute -top-5 left-1/2 -translate-x-1/2 flex h-[54px] w-[54px] items-center justify-center rounded-full bg-[#FBAC40] text-white border-4 border-[#18162A] shadow-[0_4px_10px_rgba(251,172,64,0.45)] ${
                        isActive ? 'ring-2 ring-[#FBAC40]/60' : ''
                      }`}
                    >
                      <Icons.Home size={28} />
                    </span>
                    <span className={labelClass(isActive)}>{item.title}</span>
                  </>
                )}
              </NavLink>
            ) : (
              <NavLink
                to={item.path}
                className="flex flex-1 flex-col items-center justify-end gap-[6px] pb-2"
              >
                {({ isActive }) => (
                  <>
                    <img
                      src={item.imgUrl}
                      alt=""
                      className={`h-7 w-7 object-contain transition-transform ${
                        isActive ? 'scale-110' : ''
                      }`}
                    />
                    <span className={labelClass(isActive)}>{item.title}</span>
                  </>
                )}
              </NavLink>
            )}
          </li>
        ))}
      </ul>
    </nav>
  );
};

export default MobileFooterBar;
