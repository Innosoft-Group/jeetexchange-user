interface BannerProps {
  image?: string;
}

const Banner = ({ image = '/images/match-banner/cricket.webp' }: BannerProps) => {
  return (
    <div className="w-full ">
      <img src={image} className="w-full h-auto" />
    </div>
  );
};

export default Banner;
