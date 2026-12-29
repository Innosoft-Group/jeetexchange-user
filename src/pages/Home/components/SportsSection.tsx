import React, { useRef } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import type { Swiper as SwiperType } from 'swiper';

import 'swiper/css';

import { Icons } from '@/utils/Icons';

const SportsSection = () => {
  const swiperRef = useRef<SwiperType | null>(null);

  const sportsList = [
    {
      id: 1,
      name: 'Cricket',
      imgUrl: '/images/sports-image/cricket.png',
    },
    // {
    //   id: 2,
    //   name: 'Soccer',
    //   imgUrl: '/images/sports-image/soccer.png',
    // },
    // {
    //   id: 3,
    //   name: 'Tennis',
    //   imgUrl: '/images/sports-image/tennis.png',
    // },
    // {
    //   id: 4,
    //   name: 'Horse Racing',
    //   imgUrl: '/images/sports-image/horse.png',
    // },
    // {
    //   id: 5,
    //   name: 'Greyhound',
    //   imgUrl: '/images/sports-image/greyhound.png',
    // },
    // {
    //   id: 6,
    //   name: 'Kabaddi',
    //   imgUrl: '/images/sports-image/kabaddi.png',
    // },
  ];

  return (
    <div>
      <div className="mb-[1px] mt-1 flex items-center justify-between">
        <div className="flex items-center">
          <span>
            <img
              className="mr-[10px] w-[27px]"
              src="/images/home/tabs/sportsgame-icon.svg"
              alt="Sports"
            />
          </span>
          <h2 className="text-primaryText text-[15px] sm:text-[19px]">SPORTS</h2>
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

      <Swiper
        spaceBetween={10}
        slidesPerView={3}
        breakpoints={{
          640: { slidesPerView: 4 },
          768: { slidesPerView: 5 },
          1024: { slidesPerView: 5 },
        }}
        onSwiper={(swiper) => (swiperRef.current = swiper)}
      >
        {sportsList.map((sport) => (
          <SwiperSlide key={sport.id}>
            <div
              className="flex flex-col items-center p-3 w-full bg-no-repeat rounded-[10px] bg-top h-[170px] md:h-[230px] relative overflow-hidden"
              style={{
                backgroundImage: "url('/images/sports-image/image.png')",
                backgroundSize: 'cover',
                maxWidth: '205px',
              }}
            >
              <img
                src={sport.imgUrl}
                alt={sport.name}
                className="absolute bottom-0 left-1/2 w-full -translate-x-1/2 rounded-none transition-all duration-500 ease-in-out hover:bottom-[-20px]"
              />
              <p className=" text-[14px] lg:text-2xl absolute bottom-[6px] md:bottom-[15px] text-center w-full font-semibold leading-[26px] uppercase text-white">
                {sport.name}
              </p>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default SportsSection;
