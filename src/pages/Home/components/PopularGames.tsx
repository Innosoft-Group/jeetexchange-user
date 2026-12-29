import React, { useRef } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import type { Swiper as SwiperType } from 'swiper';
import { useNavigate } from 'react-router-dom';

import 'swiper/css';

import { Icons } from '@/utils/Icons';
import Skeleton from '@/components/common/Skeleton';
import { useIsAuthenticated, useIsDemoUser } from '@/hooks/redux';
import { useGetCasinoGamesQuery } from '@/store/api/casinoApi';
import { toast } from 'react-toastify';
import { CASINO_PLAY_ENABLED, showCasinoUnavailableMessage } from '@/utils/casinoAvailability';

const POPULAR_GAMES_CATEGORY = 'card';
const POPULAR_GAMES_LIMIT = 10;

const PopularGames = () => {
  const swiperRef = useRef<SwiperType | null>(null);
  const navigate = useNavigate();
  const isAuthenticated = useIsAuthenticated();
  const isDemoUser = useIsDemoUser();

  const { data, isLoading } = useGetCasinoGamesQuery({
    category: POPULAR_GAMES_CATEGORY,
    limit: POPULAR_GAMES_LIMIT,
    page: 1,
    status: 'ACTIVE',
  });

  const games = data?.games ?? [];

  const handleGameClick = (game: { id: number; name: string; gameProviderName?: string }) => {
    if (!CASINO_PLAY_ENABLED) {
      showCasinoUnavailableMessage();
      return;
    }
    if (isDemoUser) {
      toast.error('Demo users are not allowed to play casino games.');
      return;
    }
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }
    const params = new URLSearchParams();
    if (game.name) params.set('name', game.name);
    if (game.gameProviderName) params.set('provider', game.gameProviderName);
    navigate(`/GAME/${game.id}${params.toString() ? `?${params.toString()}` : ''}`);
  };

  return (
    <div className="pb-1">
      <div className="mb-[2px] mt-1 flex items-center justify-between">
        <div className="flex items-center">
          <span>
            <img
              className="mr-[10px] w-[27px]"
              src="/images/home/populargame-icon.svg"
              alt="Sports"
            />
          </span>
          <h2 className="text-primaryText text-[15px] sm:text-[19px]">POPULAR GAMES</h2>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => swiperRef.current?.slidePrev()}
            className="bg-secondaryBg text-white flex size-[27px] items-center justify-center rounded-[8px] transition duration-300 ease-in-out"
          >
            <Icons.Back />
          </button>

          <button
            onClick={() => swiperRef.current?.slideNext()}
            className="bg-secondaryBg text-white flex size-[27px] items-center justify-center rounded-[8px] transition duration-300 ease-in-out"
          >
            <Icons.Forward />
          </button>
        </div>
      </div>

      {isLoading ? (
        <div className="flex gap-[10px]">
          {Array.from({ length: 5 }).map((_, index) => (
            <Skeleton key={index} className="!w-[100px] sm:!w-[160px] flex-shrink-0" />
          ))}
        </div>
      ) : (
        <Swiper
          slidesPerView="auto"
          spaceBetween={10}
          onSwiper={(swiper) => (swiperRef.current = swiper)}
        >
          {games.map((game) => (
            <SwiperSlide key={game.id} className="!w-[100px] sm:!w-[160px]">
              <div
                onClick={() => handleGameClick(game)}
                className="cursor-pointer relative w-full aspect-[4/3] rounded-[10px] overflow-hidden"
              >
                <img
                  className="w-full h-full object-fill rounded-[10px]"
                  src={game.gameImage}
                  alt={game.name}
                  loading="lazy"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = '/images/casino/casinofallback.png';
                  }}
                />
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      )}
    </div>
  );
};

export default PopularGames;
