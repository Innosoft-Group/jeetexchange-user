import React, { useState } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay } from 'swiper/modules';
import 'swiper/css';
import { cn } from '@/utils';

interface Match {
  id: number;
  name: string;
}

interface TabListProps {
  list: Match[];
  selected: number | string;
  onSelect: (id: number | string, name: string) => void;
  className?: string;
}

const TabList: React.FC<TabListProps> = ({ list, selected, onSelect, className }) => {
  const [active, setActive] = useState<number | string>(selected);

  const handleSelect = (id: number | string, name: string) => {
    setActive(name);
    onSelect(id, name);
  };

  return (
    <div className="w-full">
      <Swiper
        slidesPerView="auto"
        spaceBetween={6}
        modules={[Autoplay]}
        loop={true}
        autoplay={{
          delay: 2000,
          disableOnInteraction: false,
        }}
        className="px-2 py-2"
      >
        {list.map((item, index) => (
          <SwiperSlide key={index} className="!w-auto">
            <div
              role="button"
              tabIndex={0}
              onClick={() => handleSelect(item.id, item.name)}
              className={cn(
                'min-w-[80px] bg-gradient-secondary font-medium select-none text-center rounded-full px-4 py-2 my-2 text-[11px] md:text-[13px] font-poppins whitespace-nowrap transition-all duration-200  text-black',
                active === item.name ? 'shadow-solid-black' : '',
                className
              )}
            >
              {item.name}
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default TabList;
