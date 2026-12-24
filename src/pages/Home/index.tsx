import MainBanner from './components/MainBanner';
import SecondaryBanner from './components/SecondaryBanner';
import PopularGames from './components/PopularGames';
import SportsListingLogin from './components/SportsListingLogin';
import Partners from '@/components/common/Partners';

const Home = () => {
  return (
    <div>
      <MainBanner />
      <SecondaryBanner />
      <div className="px-1">
        <SportsListingLogin />
        <PopularGames />
      </div>
      <Partners />
    </div>
  );
};

export default Home;
