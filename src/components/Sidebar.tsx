import React, { useEffect, useState } from 'react';
import { NavLink } from 'react-router-dom';
import { Icons } from '@/utils/Icons';
import { useSidebar } from '@/hooks/useSidebar';
import { useTheme } from '@/context/ThemeContext';
import { useSelector } from 'react-redux';
import type { RootState } from '@/store';
import { useIsDemoUser, useIsSelfRegistered, useUserCreatedBy } from '@/hooks/redux';
import { usePwaInstall } from '@/hooks/usePwaInstall';
import { isIosDevice, isRunningStandalone } from '@/utils/pwaInstall';
import { showToastMessage } from '@/helpers';
import AddToHomeScreenModal from '@/components/AddToHomeScreenModal';

interface SidebarProps {
  sidebarOpen: boolean;
  setSidebarOpen: React.Dispatch<React.SetStateAction<boolean>>;
}

const Sidebar = ({ sidebarOpen, setSidebarOpen }: SidebarProps) => {
  const [sportsOpen, setSportsOpen] = useState(false);
  const [showAddToHomeScreen, setShowAddToHomeScreen] = useState(false);
  const { theme, toggleTheme } = useTheme();

  const isAuthenticated = useSelector((state: RootState) => state.auth.isAuthenticated);
  const isDemoUser = useIsDemoUser();
  const isSelfRegistered = useIsSelfRegistered();
  const userCreatedBy = useUserCreatedBy();

  const { canInstall, promptInstall } = usePwaInstall();

  const {
    sportsData,
    openSport,
    openCompetition,
    selectedSport,
    competitions,
    competitionsLoading,
    events,
    eventsLoading,
    toggleSport,
    toggleCompetition,
  } = useSidebar();

  const sidebarItems = [
    { id: 1, title: 'Home', path: '/', imgUrl: '/images/sidebar/home-icon.png' },
    { id: 2, title: 'In-Play', path: '/inplay', imgUrl: '/images/sidebar/inplay-icon.png' },
    // {
    //   id: 3,
    //   title: 'WWC 2026',
    //   path: '/sports/cricket/market-details/182',
    //   imgUrl: '/images/sidebar/winner-icon.png',
    // },
  ];

  // Lock page scroll while the drawer is open on mobile
  useEffect(() => {
    if (!sidebarOpen || window.innerWidth >= 1024) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prev;
    };
  }, [sidebarOpen]);

  const handleDownloadApkClick = async () => {
    if (isRunningStandalone()) {
      showToastMessage('info', 'App is already installed');
      return;
    }

    if (isIosDevice()) {
      setShowAddToHomeScreen(true);
      return;
    }

    if (!canInstall) {
      showToastMessage('info', 'App is already installed or not supported on this browser');
      return;
    }
    const outcome = await promptInstall();
    if (outcome === 'accepted') {
      setSidebarOpen(false);
    }
  };

  return (
    <>
      {/* ── Mobile overlay backdrop ── */}
      {sidebarOpen && (
        <div
          className="fixed top-[110px] inset-x-0 h-[calc(100dvh-110px)] z-[998] bg-black/50 backdrop-blur-[1px] lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* ── Sidebar panel ── */}
      <div
        className={`fixed top-[110px] left-0 h-[calc(100dvh-110px)] z-[999] flex flex-col overflow-y-auto bg-white dark:bg-darkPanelBg p-[10px] pt-4 lg:pt-9
          shadow-[4px_0_16px_#00000040] lg:shadow-[1.95px_1.95px_2.6px_#00000026] transition-transform duration-300
          w-[80%] max-w-[300px] lg:w-[252px] lg:max-w-none ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}
          lg:translate-x-0
        `}
      >
        <p className="px-[10px] mb-2 text-[11px] font-semibold uppercase tracking-wider opacity-60 lg:hidden">
          Menu
        </p>
        <ul className="w-full">
          {sidebarItems.map((item) => (
            <li key={item.id} className="mb-[2px]">
              <NavLink
                to={item.path}
                onClick={() => setSidebarOpen(false)}
                className={({ isActive }) =>
                  `hover:bg-[linear-gradient(90deg,#fec733,#18162a00)] flex items-center w-full py-1 px-[10px] text-sm font-bold rounded-full ${
                    isActive ? 'bg-[linear-gradient(90deg,#fec733,#18162a00)]' : ''
                  }`
                }
              >
                <span className="flex h-8 w-8 mr-[5px] bg-[#1f2c38] rounded-full justify-center items-center">
                  <img src={item.imgUrl} alt={item.title} className="w-8 h-auto" />
                </span>
                {item.title}
              </NavLink>
            </li>
          ))}

          {/* SPORTS */}
          <li>
            <div
              onClick={() => setSportsOpen(!sportsOpen)}
              className="flex items-center w-full py-2 px-[10px] text-sm font-bold relative cursor-pointer"
            >
              <span className="flex h-8 w-8 mr-[5px] bg-[#1f2c38] rounded-full justify-center items-center">
                <img src="/images/sidebar/sports-icon.png" alt="sports" className="w-8 h-auto" />
              </span>
              <span>Sports</span>
              <Icons.CaretDown
                className={`absolute right-[10px] transition-transform duration-300 ${
                  sportsOpen ? 'rotate-0' : '-rotate-90'
                }`}
              />
            </div>

            {sportsOpen && (
              <div className="text-xs px-[5px] py-[2px] rounded-[5px] font-medium">
                <div className="w-full">
                  {sportsData.map((sport) => (
                    <div key={sport.id} className="pl-5 my-1">
                      {/* Sport row */}
                      <div
                        onClick={() => toggleSport(sport.id)}
                        className="flex items-center gap-[5px] relative h-[35px] hover:bg-[linear-gradient(90deg,#05960b,#18162a00)] rounded-l-[50px] cursor-pointer"
                      >
                        <img className="w-8 h-auto" src={sport.imgUrl} alt="" />
                        <span className="w-[140px] max-w-[140px]">{sport.name}</span>
                        {sport.apiName && (
                          <span className="absolute right-0">
                            {openSport === sport.id ? (
                              <Icons.MinusSquare size={12} />
                            ) : (
                              <Icons.PlusSquare size={12} />
                            )}
                          </span>
                        )}
                      </div>

                      {/* Competitions list */}
                      {openSport === sport.id && sport.apiName && (
                        <div className="border-l-2 border-orange-400">
                          {competitionsLoading ? (
                            <p className="text-xs py-2 pl-4 text-gray-500">Loading...</p>
                          ) : competitions.length === 0 ? (
                            <p className="text-xs py-2 pl-4 text-gray-500">No tournaments</p>
                          ) : (
                            competitions.map((competition) => (
                              <div key={competition.id}>
                                {/* Competition row */}
                                <div
                                  onClick={() => toggleCompetition(competition.id)}
                                  className="flex items-center justify-between w-full py-2 pl-4 pr-2 text-left relative cursor-pointer hover:text-green-700 dark:hover:text-white"
                                >
                                  <span>{competition.name}</span>
                                  <span className="absolute right-0">
                                    {openCompetition === competition.id ? (
                                      <Icons.MinusSquare size={12} />
                                    ) : (
                                      <Icons.PlusSquare size={12} />
                                    )}
                                  </span>
                                </div>

                                {/* Matches list */}
                                {openCompetition === competition.id && sport.urlPath && (
                                  <div className="ml-4 border-l-2 border-orange-400">
                                    {eventsLoading ? (
                                      <p className="text-xs py-2 pl-4 text-gray-500">Loading...</p>
                                    ) : events.length === 0 ? (
                                      <p className="text-xs py-2 pl-4 text-gray-500">No matches</p>
                                    ) : (
                                      events.map((event) => (
                                        <NavLink
                                          key={event.id}
                                          to={`/sports/${sport.urlPath}/market-details/${event.id}`}
                                          onClick={() => setSidebarOpen(false)}
                                          className={({ isActive }) =>
                                            `block py-2 pl-4 pr-2 text-xs cursor-pointer hover:text-green-700 dark:hover:text-white ${
                                              isActive
                                                ? 'font-semibold text-green-700 dark:text-white'
                                                : ''
                                            }`
                                          }
                                        >
                                          {event.name}
                                        </NavLink>
                                      ))
                                    )}
                                  </div>
                                )}
                              </div>
                            ))
                          )}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </li>

          {/* CASINO */}
          <li className="mt-2 mb-[2px]">
            <NavLink
              to="/LIVECASINO"
              onClick={() => setSidebarOpen(false)}
              className={({ isActive }) =>
                `hover:bg-[linear-gradient(90deg,#fec733,#18162a00)] flex items-center w-full py-1 px-[10px] text-sm font-bold rounded-full ${
                  isActive ? 'bg-[linear-gradient(90deg,#fec733,#18162a00)]' : ''
                }`
              }
            >
              <span className="flex h-8 w-8 mr-[5px] bg-[#1f2c38] rounded-full justify-center items-center">
                <img src="/images/sidebar/casino-icon.png" alt="casino" className="w-8 h-auto" />
              </span>
              Casino
            </NavLink>
          </li>

          {/* {isAuthenticated &&
            !isDemoUser &&
            (isSelfRegistered || userCreatedBy === 'OWNER'
              ? systemSettings?.deposit?.selection
              : true) && (
              <li className="mb-[2px]">
                <NavLink
                  to="/deposit"
                  onClick={() => setSidebarOpen(false)}
                  className={({ isActive }) =>
                    `hover:bg-[linear-gradient(90deg,#fec733,#18162a00)] flex items-center w-full py-1 px-[10px] text-sm font-bold rounded-full ${
                      isActive ? 'bg-[linear-gradient(90deg,#fec733,#18162a00)]' : ''
                    }`
                  }
                >
                  <span className="flex h-8 w-8 mr-[5px] bg-[#1f2c38] rounded-full justify-center items-center">
                    <Icons.Deposit className="text-green-400" size={18} />
                  </span>
                  Deposit
                </NavLink>
              </li>
            )} */}
          {/* {isAuthenticated &&
            !isDemoUser &&
            (isSelfRegistered || userCreatedBy === 'OWNER'
              ? systemSettings?.withdrawal?.selection
              : true) && (
              <li className="mb-[2px]">
                <NavLink
                  to="/withdraw"
                  onClick={() => setSidebarOpen(false)}
                  className={({ isActive }) =>
                    `hover:bg-[linear-gradient(90deg,#fec733,#18162a00)] flex items-center w-full py-1 px-[10px] text-sm font-bold rounded-full ${
                      isActive ? 'bg-[linear-gradient(90deg,#fec733,#18162a00)]' : ''
                    }`
                  }
                >
                  <span className="flex h-8 w-8 mr-[5px] bg-[#1f2c38] rounded-full justify-center items-center">
                    <Icons.Withdraw className="text-red-400" size={18} />
                  </span>
                  Withdraw
                </NavLink>
              </li>
            )} */}
        </ul>

        <ul className="w-full mt-auto pt-3 border-t border-black/10 dark:border-white/10 lg:mt-2 lg:pt-0 lg:border-t-0">
          <li className="mt-2 mb-2">
            <button
              type="button"
              onClick={handleDownloadApkClick}
              className="w-full py-2 rounded-full bg-[#111020] text-white font-bold border border-secondaryBg hover:bg-[#FEC733] transition-colors"
              style={{ filter: 'drop-shadow(1px 2px 4px #ffd04e)' }}
            >
              Download APK
            </button>
          </li>

          <li className="mt-2 mb-2">
            <div className="flex items-baseline justify-between w-full">
              <div className="flex items-center w-3/4 text-sm font-bold">
                <span className="flex h-8 mr-[5px] overflow-hidden align-bottom w-8 bg-[#1f2c38] justify-center items-center rounded-[50px]">
                  <img
                    src={
                      theme === 'dark'
                        ? '/images/sidebar/lighttheme-icon.png'
                        : '/images/sidebar/darktheme-icon.png'
                    }
                    className="w-8 h-auto"
                    alt=""
                  />
                </span>
                <span>{theme === 'dark' ? 'Light Theme' : 'Dark Theme'}</span>
              </div>
              <button
                onClick={toggleTheme}
                className={`relative w-11 h-6 rounded-full transition-all duration-300 ${
                  theme === 'dark' ? 'bg-[#FEC733]' : 'bg-[#3b3b3b]'
                }`}
              >
                <span
                  className={`absolute top-0.5 left-0.5 h-5 w-5 rounded-full bg-white transition-transform duration-300 ${
                    theme === 'dark' ? 'translate-x-5' : ''
                  }`}
                />
              </button>
            </div>
          </li>
        </ul>
      </div>

      <AddToHomeScreenModal
        isOpen={showAddToHomeScreen}
        onClose={() => setShowAddToHomeScreen(false)}
      />
    </>
  );
};

export default Sidebar;
