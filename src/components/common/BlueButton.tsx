import React from 'react';

type Props = {
  price?: string;
  size?: string;
};

function BlueButton({ price = '1.23', size = '23K' }: Props) {
  return (
    <div className="bg-[#A4D2FF] rounded-[20px] py-1 flex flex-col items-center justify-center h-8 md:h-[30px] shrink-0 w-[38px] xs:w-[50px] md:w-[56px]">
      <div className="text-black text-[12px] leading-[12px] tracking-[0.15px] shrink-0">
        {price}
      </div>
      <div className="text-black opacity-60 text-[9px] font-black shrink-0 leading-[12px] tracking-[0.15px]">
        {size}
      </div>
    </div>
  );
}

export default BlueButton;
