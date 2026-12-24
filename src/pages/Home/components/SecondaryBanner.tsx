import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay } from 'swiper/modules';

import 'swiper/css';
import { useGetBannersQuery } from '@/store/api/contentApi';

const swiperProps = {
  modules: [Autoplay],
  slidesPerView: 1,
  loop: true,
  autoplay: { delay: 3000, disableOnInteraction: false },
  className: 'w-full',
};

const SecondaryBanner = () => {
  const { data: webData } = useGetBannersQuery({ platform: 'WebBanner', type: 'SecondaryBanner' });
  const { data: appData } = useGetBannersQuery({ platform: 'AppBanner', type: 'SecondaryBanner' });

  const webBanners = (webData?.data?.WebBanner?.SecondaryBanner ?? []).slice(0, 3);
  const appBanners = (appData?.data?.AppBanner?.SecondaryBanner ?? []).slice(0, 3);

  if (!webBanners.length && !appBanners.length) return null;

  return (
    <div className="w-full mt-1.5 md:mt-[10px]">
      {/* desktop grid: fixed to the reference 545x285 ratio so any uploaded size still fills consistently */}
      <div className="hidden md:grid grid-cols-3 gap-[10px]">
        {webBanners.map((banner) => (
          <div key={banner.id} className="w-full aspect-[545/285] overflow-hidden rounded-[6px]">
            <img src={banner.image} alt={banner.name} className="w-full h-full object-fill" />
          </div>
        ))}
      </div>
      {/* mobile slider */}
      <div className="md:hidden">
        <Swiper
          {...swiperProps}
          spaceBetween={10}
          breakpoints={{
            0: { slidesPerView: 1 },
            640: { slidesPerView: 2 },
          }}
        >
          {appBanners.map((banner) => (
            <SwiperSlide key={banner.id}>
              <img src={banner.image} alt={banner.name} className="w-full h-[120px] object-cover" />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </div>
  );
};

export default SecondaryBanner;
