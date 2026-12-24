import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay } from 'swiper/modules';

import 'swiper/css';
import { useGetBannersQuery } from '@/store/api/contentApi';
import { Banner } from '@/types/Content';

const swiperProps = {
  modules: [Autoplay],
  slidesPerView: 1,
  loop: true,
  autoplay: { delay: 3000, disableOnInteraction: false },
  className: 'w-full',
};

const fallbackBanner = { id: 0, img: '/images/inplay/inplay.webp' };

type FallbackBanner = typeof fallbackBanner;
type BannerItem = Banner | FallbackBanner;

const getBannerImage = (banner: BannerItem) => ('image' in banner ? banner.image : banner.img);

const SportBanner = () => {
  const { data: webData } = useGetBannersQuery({ platform: 'WebBanner', type: 'SportBanner' });
  const { data: appData } = useGetBannersQuery({ platform: 'AppBanner', type: 'SportBanner' });

  const webBanners = webData?.data?.WebBanner?.SportBanner ?? [];
  const appBanners = appData?.data?.AppBanner?.SportBanner ?? [];

  const desktopBanners: BannerItem[] = webBanners.length ? webBanners : [fallbackBanner];
  const mobileBanners: BannerItem[] = appBanners.length ? appBanners : [fallbackBanner];

  return (
    <div className="w-full">
      {/* desktop banners */}
      <div className="hidden md:block">
        <Swiper {...swiperProps}>
          {desktopBanners.map((banner) => (
            // fixed to the reference ratio (1920x300) so any uploaded size still fills consistently
            <SwiperSlide key={banner.id}>
              <div className="w-full aspect-[1920/300] overflow-hidden">
                <img
                  src={getBannerImage(banner)}
                  alt={`Banner ${banner.id}`}
                  className="w-full h-full object-fill"
                />
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
      {/* mobile banners */}
      <div className="md:hidden">
        <Swiper {...swiperProps}>
          {mobileBanners.map((banner) => (
            <SwiperSlide key={banner.id}>
              <div className="w-full aspect-[1920/300] overflow-hidden">
                <img
                  src={getBannerImage(banner)}
                  alt={`Banner ${banner.id}`}
                  className="w-full h-full object-fill"
                />
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </div>
  );
};

export default SportBanner;
