import { useState } from 'react';

const SportsTab = () => {
  const [activeId, setActiveId] = useState<number | null>(null);

  const sportsList = [
    {
      id: 1,
      name: 'Cricket',
      imgUrl: '/images/home/tabs/cicon.png',
    },
    // {
    //   id: 2,
    //   name: 'Soccer',
    //   imgUrl: '/images/home/tabs/sportsgame-icon.svg',
    // },
    // {
    //   id: 3,
    //   name: 'Tennis',
    //   imgUrl: '/images/home/tabs/ticon.png',
    // },
    // {
    //   id: 4,
    //   name: 'Horse Racing',
    //   imgUrl: '/images/home/tabs/hicon.png',
    // },
    // {
    //   id: 5,
    //   name: 'Greyhound Racing',
    //   imgUrl: '/images/home/tabs/gicon.png',
    // },
    // {
    //   id: 6,
    //   name: 'Kabaddi',
    //   imgUrl: '/images/home/tabs/image.png',
    // },
  ];
  return (
    <div className="flex my-[10px] mr-[10px] gap-[10px] overflow-scroll scrollbar-hide">
      {sportsList?.map((item) => (
        <li
          key={item.id}
          onClick={() => setActiveId(item.id)}
          style={
            activeId === item.id
              ? { backgroundColor: '#fec733', boxShadow: 'inset 0 0 14px 11px #fbac40' }
              : undefined
          }
          className="
    relative flex items-center justify-center
    w-[200px] px-[30px] py-[15px]
    mr-[10px] overflow-hidden rounded-[10px]
    bg-[#1f2c38] text-[16px] font-bold
    text-white uppercase cursor-pointer leading-none
    border-b-3 border-transparent shrink-0
    hover:bg-[#fec733] hover:shadow-[inset_0_0_14px_11px_#fbac40]
  "
        >
          {item.name}

          <img
            src={item.imgUrl}
            alt={item.name}
            className="absolute top-[5px] right-[-3px] w-[27%] h-[50px] opacity-60 z-[5]"
          />
        </li>
      ))}
    </div>
  );
};

export default SportsTab;
