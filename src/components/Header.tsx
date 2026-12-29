import { headerItems, mobileHeaderItems } from '@/utils/constants';
import { Icons } from '@/utils/Icons';
import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import ProfileDrawer from './ProfileDrawer';
import HeaderSearch from './HeaderSearch';
import { useIsAuthenticated } from '@/hooks';
import { useGetUserProfileQuery, useGetUserWalletsQuery } from '@/store/api/userApi';
import { useGetFixtureCountsQuery } from '@/store/api/eventsApi';
import { useIsDemoUser, useIsSelfRegistered, useUserCreatedBy } from '@/hooks/redux';
import { useTheme } from '@/context/ThemeContext';

interface HeaderProps {
  sidebarOpen: boolean;
  setSidebarOpen: React.Dispatch<React.SetStateAction<boolean>>;
}

// Maps a headerItems/mobileHeaderItems title to the sport key used by /fixture/counts
const sportCountKey: Record<string, string> = {
  cricket: 'Cricket',
  // soccer: 'Soccer',
  // tennis: 'Tennis',
  // horse: 'HorseRacing',
  // greyhound: 'Greyhound',
};

const Header = ({ sidebarOpen, setSidebarOpen }: HeaderProps) => {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const [openDrawer, setOpenDrawer] = useState(false);
  const isAuthenticated = useIsAuthenticated();
  const isDemoUser = useIsDemoUser();
  const isSelfRegistered = useIsSelfRegistered();
  const userCreatedBy = useUserCreatedBy();
  const { theme, toggleTheme } = useTheme();

  useGetUserProfileQuery(undefined, { skip: !isAuthenticated });

  const { data: wallets } = useGetUserWalletsQuery(undefined, {
    skip: !isAuthenticated,
    pollingInterval: 5000,
  });

  const mainWallet = wallets?.find((w) => w.type?.toLowerCase() === 'main');
  const mainBalance = (
    Number(mainWallet?.amount ?? 0) - Math.abs(Number(mainWallet?.exposureAmount ?? 0))
  ).toFixed(2);

  const { data: fixtureCounts } = useGetFixtureCountsQuery(undefined, {
    pollingInterval: 2000,
  });
  const inplaySportCounts = fixtureCounts?.counts?.inplay?.sports ?? {};

  const handleRefresh = () => {
    window.location.reload();
  };

  return (
    <>
      <header className="bg-headerBg h-[70px] fixed text-primaryText w-full z-30 top-0 py-[5px]">
        {isDemoUser && (
          <div className="text-[13px] text-center flex justify-center items-center w-[145px] rounded-b-[5px] absolute top-[9px] left-1/2 -translate-x-1/2 -translate-y-1/2 bg-[#FF0000] text-white  md:py-1 z-10">
            Demo Account
          </div>
        )}
        <div className="w-full px-1 sm:px-3 mx-auto h-full">
          <div className="flex items-center justify-between h-full">
            <div className="flex items-center gap-3">
              <div className="flex items-center cursor-pointer w-[180px] sm:w-[200px] md:w-[235px]">
                <span className="mr-[7px]">
                  <Icons.Menu
                    size={14}
                    className="text-white lg:hidden"
                    onClick={() => setSidebarOpen(!sidebarOpen)}
                  />
                </span>
                <Link to="/">
                  <img
                    src="/images/jeetexchange-logo.png"
                    className="max-h-[37px] md:max-h-[47px]"
                    alt=""
                  />
                </Link>
              </div>
            </div>

            <div className="flex items-center gap-[6px] md:gap-3">
              <button
                type="button"
                onClick={handleRefresh}
                aria-label="Refresh"
                className="hidden md:flex items-center gap-1.5 px-3 py-2 text-white text-[12px] rounded-[50px] bg-[#111020] border border-secondaryBg font-bold [filter:var(--btn-dropshadow)] hover:bg-[#1f2c38] transition-colors"
              >
                <Icons.Refresh size={13} />
                <span className="hidden sm:inline">Refresh</span>
              </button>
              <HeaderSearch />
              <div className="flex items-center gap-[6px]">
                <button
                  type="button"
                  onClick={toggleTheme}
                  aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
                  className="lg:hidden size-9 shrink-0 rounded-full bg-[#111020] border border-secondaryBg flex items-center justify-center text-white [filter:var(--btn-dropshadow)]"
                >
                  {theme === 'dark' ? <Icons.Sun size={16} /> : <Icons.Moon size={16} />}
                </button>
                {isAuthenticated ? (
                  <>
                    {/* <div className="hidden md:flex lg:hidden gap-[6px]">
                    {!isDemoUser &&
                      (isSelfRegistered || userCreatedBy === 'OWNER'
                        ? systemSettings?.deposit?.selection
                        : true) && (
                        <Link
                          to="/deposit"
                          className="px-[16px] py-2 text-white text-[12px] sm:text-[14px] rounded-[50px] bg-[#111020] border border-secondaryBg flex items-center gap-1 justify-center font-bold [filter:var(--btn-dropshadow)] hover:bg-[#fec733]"
                        >
                          Deposit
                        </Link>
                      )}
                    {!isDemoUser &&
                      (isSelfRegistered || userCreatedBy === 'OWNER'
                        ? systemSettings?.withdrawal?.selection
                        : true) && (
                        <Link
                          to="/withdraw"
                          className="px-[16px] py-2 text-white text-[12px] sm:text-[14px] rounded-[50px] bg-[#111020] border border-secondaryBg flex items-center gap-1 justify-center font-bold [filter:var(--btn-dropshadow)] hover:bg-[#fec733]"
                        >
                          Withdraw
                        </Link>
                      )}
                  </div> */}
                    <button
                      onClick={() => setOpenDrawer(true)}
                      aria-label="Profile"
                      className="size-9 md:size-auto md:w-[90%] md:px-[25px] md:py-3 text-white text-[14px] rounded-[50px] bg-[#111020] border border-secondaryBg flex items-center justify-center gap-2 font-bold [filter:var(--btn-dropshadow)]"
                    >
                      <span className="hidden md:inline">{mainBalance}</span>
                      <Icons.User size={16} className="text-white shrink-0" />
                    </button>
                  </>
                ) : (
                  <>
                    <button
                      onClick={() => navigate('/login')}
                      className="w-[90%] px-[25px] py-2 text-white text-[12px] sm:text-[14px] rounded-[50px] bg-[#111020] border border-secondaryBg flex items-center justify-center font-bold [filter:var(--btn-dropshadow)] hover:bg-[#fec733]"
                    >
                      Login
                    </button>
                    {/* {systemSettings?.registration?.selection && (
                    <button
                      onClick={() => dispatch(openModal({ name: 'register' }))}
                      className="w-[90%] px-[25px] py-2 text-white text-[12px] sm:text-[14px] rounded-[50px] bg-[#111020] border border-secondaryBg flex items-center justify-center font-bold [filter:var(--btn-dropshadow)] hover:bg-[#fec733]"
                    >
                      Register
                    </button>
                  )} */}
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
        <ProfileDrawer open={openDrawer} onClose={() => setOpenDrawer(false)} />
      </header>
      <div className="fixed top-[70px] left-0 z-20 w-full bg-section-gradient">
        <div className="h-[40px] overflow-x-auto overflow-y-hidden [scrollbar-width:thin] [scrollbar-color:rgba(0,0,0,0.3)_transparent] [&::-webkit-scrollbar]:h-1.5 [&::-webkit-scrollbar-track]:bg-transparent [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-thumb]:bg-black/30 hover:[&::-webkit-scrollbar-thumb]:bg-black/40">
          <div className="flex items-center gap-2 h-full px-3 justify-start lg:pl-[250px] sm:min-w-full">
            {mobileHeaderItems.map((item) => {
              const countKey = sportCountKey[item.title];
              const liveCount = countKey ? (inplaySportCounts[countKey] ?? 0) : undefined;
              const isActive = pathname === item.path || pathname.startsWith(`${item.path}/`);

              return (
                <Link
                  key={item.id}
                  to={item.path}
                  className={`relative flex items-center gap-1.5 shrink-0 rounded-full px-3 py-[7px] text-[13px] font-bold uppercase leading-none whitespace-nowrap transition-colors ${
                    isActive ? 'bg-headerBg text-white shadow-sm' : 'text-black '
                  }`}
                >
                  <span className="relative flex size-6 shrink-0 items-center justify-center overflow-hidden rounded-full">
                    <img className="w-6 h-6 object-contain" src={item.imgUrl} alt={item.title} />
                    {!!liveCount && (
                      <span className="absolute -top-1.5 -right-1.5 flex h-[11px] min-w-[11px] items-center justify-center rounded-full bg-[#EF1717] px-[2px] text-[7px] font-bold leading-none text-white">
                        {liveCount}
                      </span>
                    )}
                  </span>
                  {item.title}
                </Link>
              );
            })}
          </div>
        </div>
      </div>
      <div className="h-[110px]" aria-hidden="true" />
    </>
  );
};

export default Header;
