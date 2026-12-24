import { mainBanners, mainBannersMobile, mainBannersLogin } from '@/utils/constants';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay } from 'swiper/modules';

import 'swiper/css';
import { useIsAuthenticated } from '@/hooks';
import { useGetBannersQuery } from '@/store/api/contentApi';
import { Banner } from '@/types/Content';

const swiperProps = {
  modules: [Autoplay],
  slidesPerView: 1,
  loop: true,
  autoplay: { delay: 3000, disableOnInteraction: false },
  className: 'w-full',
};

type FallbackBanner = { id: number; img: string };
type BannerItem = Banner | FallbackBanner;

const getBannerImage = (banner: BannerItem) => ('image' in banner ? banner.image : banner.img);

const MainBanner = () => {
  const isAuthenticated = useIsAuthenticated();
  const bannerType = 'HomeBanner';

  const { data: webData } = useGetBannersQuery({ platform: 'WebBanner', type: bannerType });
  const { data: appData } = useGetBannersQuery({ platform: 'AppBanner', type: bannerType });

  const webBanners = webData?.data?.WebBanner?.[bannerType] ?? [];
  const appBanners = appData?.data?.AppBanner?.[bannerType] ?? [];

  const desktopFallback = mainBannersLogin;
  const mobileFallback = mainBannersLogin;

  const desktopBanners: BannerItem[] = webBanners.length ? webBanners : desktopFallback;
  const mobileBanners: BannerItem[] = appBanners.length ? appBanners : mobileFallback;

  if (!desktopBanners.length && !mobileBanners.length) return null;

  return (
    <div className="w-full  relative">
      {/* desktop banners */}
      <div className="hidden md:block">
        <Swiper {...swiperProps}>
          {desktopBanners.map((banner) => (
            // fixed to the reference ratio (1664x260 logged in, 1664x540 logged out)
            // so any uploaded size still fills consistently
            <SwiperSlide key={banner.id}>
              <div className="w-full overflow-hidden aspect-[1664/260]">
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
            // fixed to the reference ratio (400x156 logged in, 400x210 logged out)
            // so any uploaded size still fills consistently
            <SwiperSlide key={banner.id}>
              <div
                className={`w-full overflow-hidden ${
                  isAuthenticated ? 'aspect-[400/156]' : 'aspect-[400/210]'
                }`}
              >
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

export default MainBanner;
