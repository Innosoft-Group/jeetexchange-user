import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay } from 'swiper/modules';
import { useNavigate } from 'react-router-dom';
import 'swiper/css';

const CasinoBanner = () => {
  const navigate = useNavigate();

  const handleBannerClick = () => {
    navigate('/login');
  };

  const casinoBanners = [
    {
      id: 1,
      imgUrl: '/images/home/casino/bonus-1.jpg',
    },
    {
      id: 2,
      imgUrl: '/images/home/casino/bonus-2.jpg',
    },
    {
      id: 3,
      imgUrl: '/images/home/casino/bonus-3.jpg',
    },
    {
      id: 4,
      imgUrl: '/images/home/casino/bonus-4.jpg',
    },
  ];

  return (
    <div className="mt-[10px]">
      <Swiper
        modules={[Autoplay]}
        slidesPerView={3}
        spaceBetween={10}
        loop={true}
        autoplay={{
          delay: 3000,
          disableOnInteraction: false,
        }}
        className="w-full"
        breakpoints={{
          320: {
            slidesPerView: 2,
          },
          640: {
            slidesPerView: 3,
          },
        }}
      >
        {casinoBanners.map((item) => (
          <SwiperSlide key={item.id}>
            <img
              src={item.imgUrl}
              alt={`Casino Banner ${item.id}`}
              className="w-full rounded-[6px] object-cover cursor-pointer"
              onClick={handleBannerClick}
            />
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default CasinoBanner;
