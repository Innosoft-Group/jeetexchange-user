type Props = {
  sportName?: string;
};
import HorseIcon from '@/assets/icons/sports/horse.svg';
import GreyhoundIcon from '@/assets/icons/sports/greyhound.svg';

const Header = ({ sportName }: Props) => {
  const Icon = sportName === 'horse' ? HorseIcon : GreyhoundIcon;
  return (
    <div className="max-md:bg-sports-header-gradient md:bg-sports-header-gradient border border-white rounded-[30px] my-1 flex justify-between items-center">
      <div className="flex items-center py-1 gap-5 px-3">
        {sportName ? (
          <>
            <img src={Icon} alt="" />
            <div className="uppercase text-white">{sportName} Matches</div>
          </>
        ) : (
          <div className="uppercase text-white">Match Schedule</div>
        )}
      </div>
    </div>
  );
};

export default Header;
