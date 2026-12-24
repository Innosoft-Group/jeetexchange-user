import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Partners from '@/components/common/Partners';
import { useCasinoGames } from './hooks/useCasinoGames';
import { cn, formatLabel } from '@/utils';
import { Icons } from '@/utils/Icons';
import { clearCasinoGameDetail } from '@/store/slices/casinoGameDetailSlice';
import Skeleton from '@/components/common/Skeleton';
import { CASINO_PAGE_LABELS, CasinoPageType } from '@/utils/casinoProviders';

interface CasinoGamesProps {
  pageType: CasinoPageType;
}

const CasinoGames: React.FC<CasinoGamesProps> = ({ pageType }) => {
  const navigate = useNavigate();
  const isSlotPage = pageType === 'SLOT';
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [modalSearch, setModalSearch] = useState('');

  const closeFilterModal = () => {
    setIsFilterOpen(false);
    setModalSearch('');
  };

  useEffect(() => {
    closeFilterModal();
  }, [pageType]);

  const {
    debouncedSearch,
    selectedProvider,
    selectedCategory,
    setSelectedCategory,
    setIsIframeLoaded,
    allGames,
    hasMore,
    isLoading,
    isFetching,
    error,
    failedImages,
    setFailedImages,
    handleProviderSelect,
    handleGameClick,
    // handleToggleFavorite,
    categoryList,
    providerList,
    observerTarget,
    gameUrl,
    setGameUrl,
    sessionLoading,
    dispatch,
  } = useCasinoGames(pageType);

  const filteredModalCategories = categoryList.filter((cat) =>
    cat.toLowerCase().includes(modalSearch.toLowerCase())
  );

  if (error) {
    return (
      <div className="min-h-screen p-4 mt-28">
        <div className="flex items-center justify-center h-64 text-center">
          <div>
            <p className="text-red-500 text-lg mb-2">Error loading games</p>
            <p className="text-gray-500">Please try again later</p>
          </div>
        </div>
      </div>
    );
  }

  if (gameUrl && !sessionLoading) {
    return (
      <div className="fixed inset-0 z-[998] w-screen h-screen md:relative md:inset-auto md:z-auto md:w-full md:h-[calc(100vh-125px)]  lg:h-[calc(100vh-var(--top-offset))] flex justify-center bg-black">
        <button
          onClick={() => {
            dispatch(clearCasinoGameDetail());
            setIsIframeLoaded(false);
            setGameUrl('');
          }}
          className="flex gap-x-2 items-center px-2 py-1 absolute top-2 text-white shadow-md bg-[#EAAD07] opacity-50 hover:opacity-100 rounded-full z-[8]"
        >
          <span className="text-sm">Close</span>
          <Icons.close className="h-5 w-5 bg-primary-dark rounded-full p-1" />
        </button>
        <iframe
          src={gameUrl}
          title="casino games"
          className="h-full w-full"
          allow="autoplay; fullscreen"
          sandbox="allow-scripts allow-same-origin allow-popups allow-forms"
          onLoad={() => setIsIframeLoaded(false)}
        />
      </div>
    );
  }

  return (
    <div className=" ">
      {/* Banner */}
      <div className="w-full">
        <img
          src="/images/casino/livecasino.webp"
          alt={CASINO_PAGE_LABELS[pageType]}
          className="w-full object-cover max-h-[200px] md:max-h-[300px] lg:max-h-[380px]"
        />
      </div>

      <div className="px-2 py-2 md:px-3 md:py-1 bg-bodyBg">
        {/* Provider Tabs */}
        {/* <div className="flex items-center gap-1.5 overflow-x-auto py-1.5 pb-2">
          {providerList.map((provider, index) => (
            <button
              key={index}
              onClick={() => handleProviderSelect(provider.id, provider.name)}
              className={cn(
                'flex-shrink-0 px-5 py-2 rounded text-[12px] font-medium border transition-all whitespace-nowrap',
                selectedProvider === provider.name
                  ? 'bg-[#FEC733] text-black border-transparent'
                  : 'bg-white text-black border-[#CED4DA] hover:border-gray-600'
              )}
            >
              {provider.name}
            </button>
          ))}
        </div> */}

        {/* Search + Category Row */}
        <div className="flex items-center gap-2 mt-1.5">
          <div className="flex items-center gap-2 flex-1 rounded px-2.5 py-1.5 bg-white">
            <Icons.search className="text-gray-700 w-4 h-4 flex-shrink-0 stroke-[2.5]" />
            <input
              key={pageType}
              className="w-full text-black placeholder:text-gray-700 placeholder:font-medium outline-none bg-transparent text-sm font-medium"
              placeholder="Search"
              onChange={(e) => debouncedSearch(e.target.value)}
            />
          </div>
          {/* {!isSlotPage && (
            <button
              onClick={() => setIsFilterOpen(true)}
              className="flex-shrink-0 bg-[#FEC733] text-black font-normal px-10 py-1.5 rounded text-sm whitespace-nowrap"
            >
              Category
            </button>
          )} */}
        </div>

        {/* Category Tabs */}
        {/* <div className="flex items-center gap-1.5 overflow-x-auto py-1.5 pb-2 mt-1.5">
          {isSlotPage ? (
            <span className="flex-shrink-0 px-4 py-1.5 rounded text-[12px] font-medium border border-transparent bg-[#FEC733] text-black whitespace-nowrap cursor-default">
              Slot
            </span>
          ) : (
            categoryList.map((cat, index) => (
              <button
                key={index}
                onClick={() => setSelectedCategory(cat)}
                className={cn(
                  'flex-shrink-0 px-4 py-1.5 rounded text-[12px] font-medium border transition-all whitespace-nowrap',
                  selectedCategory === cat
                    ? 'bg-[#FEC733] text-black border-transparent'
                    : 'bg-white text-black border-[#CED4DA] hover:border-gray-600'
                )}
              >
                {cat === 'ALL' ? 'ALL' : formatLabel(cat)}
              </button>
            ))
          )}
        </div> */}

        {/* Games Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 gap-2 mt-1.5">
          {allGames.map((game, index) => (
            <div key={index} className="group relative w-full flex flex-col">
              {/* Card image */}
              <div className="relative w-full aspect-[4/3] rounded-[6px] overflow-hidden border-2 border-[#FBAC40]">
                {failedImages.has(game?.id) ? (
                  <>
                    <img
                      src="/images/casino/casinofallback.png"
                      alt=""
                      className="w-full h-full object-fill"
                    />
                    <div className="absolute bottom-0 left-0 right-0 bg-black/70 px-1 py-1.5">
                      <p className="text-white text-[9px] font-bold line-clamp-2 text-center uppercase leading-tight">
                        {game?.name || ''}
                      </p>
                    </div>
                  </>
                ) : (
                  <>
                    <img
                      src={game?.gameImage}
                      alt={game?.name}
                      className="w-full h-full object-fill"
                      loading="lazy"
                      onError={() => setFailedImages((prev) => new Set(prev.add(game?.id)))}
                    />
                    {/* Permanent name gradient overlay */}
                    <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent px-1.5 pt-6 pb-1.5">
                      <p className="text-white text-[9px] md:text-[10px] font-bold line-clamp-2 text-center uppercase leading-tight tracking-wide">
                        {game?.name}
                      </p>
                    </div>
                  </>
                )}

                {/* Hover overlay with PLAY button */}
                <div
                  onClick={() => {
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                    handleGameClick(game?.id, game?.gameProviderName);
                  }}
                  className="absolute inset-0 flex items-center justify-center bg-black/0 group-hover:bg-black/60 transition-colors duration-75 cursor-pointer opacity-0 group-hover:opacity-100"
                >
                  <span className="bg-[#FEC733] text-black text-[14px] font-bold px-5 py-1.5 rounded shadow-md pointer-events-none">
                    PLAY
                  </span>
                </div>

                {/* Favorite button */}
                {/* <button
                  onClick={() => handleToggleFavorite(game?.id, game.isFavorite)}
                  className={cn(
                    'absolute top-1.5 right-1.5 inline-flex justify-center items-center text-yellow-400 rounded-full p-1 scale-90 hover:scale-100 transition-transform',
                    game?.isFavorite
                      ? 'bg-black/80 opacity-100'
                      : 'bg-black/60 opacity-0 group-hover:opacity-100'
                  )}
                >
                  {game?.isFavorite ? (
                    <Icons.fillHeart className="h-3 w-3" />
                  ) : (
                    <Icons.outlineHeart className="h-3 w-3" />
                  )}
                </button> */}
              </div>

              {/* Provider name below card */}
              <p className="text-center text-[9px] md:text-[10px] text-gray-500 uppercase mt-1 tracking-wider font-medium">
                {game?.provider || ' '}
              </p>
            </div>
          ))}

          {(isLoading || isFetching) &&
            Array.from({ length: 18 }).map((_, i) => <Skeleton key={i} className="aspect-[4/3]" />)}
        </div>

        {/* Infinite Scroll Trigger */}
        {hasMore && <div ref={observerTarget} className="h-10 mt-4" />}

        {!hasMore && allGames.length > 0 && (
          <div className="text-center py-8 text-gray-400 text-sm">No more games available.</div>
        )}

        {!isLoading && allGames.length === 0 && (
          <div className="text-center py-16 text-gray-500">
            <p className="text-lg">No games found</p>
          </div>
        )}
      </div>

      {/* Filter Modal */}
      {isFilterOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50"
          onClick={closeFilterModal}
        >
          <div
            className="bg-white rounded-xl w-[90%] max-w-md mx-4 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100">
              <h2 className="text-base font-bold text-black">Filter</h2>
              <button
                onClick={closeFilterModal}
                className="text-gray-500 hover:text-black transition-colors"
              >
                <Icons.close className="h-5 w-5" />
              </button>
            </div>

            {/* Modal Search */}
            <div className="px-5 pt-4">
              <div className="flex items-center gap-2 border border-gray-200 rounded px-3 py-2 bg-white">
                <Icons.search className="text-gray-500 w-4 h-4 flex-shrink-0" />
                <input
                  className="w-full text-black placeholder:text-gray-400 outline-none bg-transparent text-sm"
                  placeholder="Search"
                  value={modalSearch}
                  onChange={(e) => setModalSearch(e.target.value)}
                />
              </div>
            </div>

            {/* Category List */}
            <div className="px-5 py-4 flex flex-wrap justify-center gap-2 max-h-72 overflow-y-auto">
              {filteredModalCategories.map((cat, index) => (
                <button
                  key={index}
                  onClick={() => {
                    setSelectedCategory(cat);
                    closeFilterModal();
                  }}
                  className={cn(
                    'px-4 py-1.5 rounded text-sm font-medium border transition-all whitespace-nowrap',
                    selectedCategory === cat
                      ? 'bg-[#FEC733] text-black border-transparent'
                      : 'bg-white text-black border-gray-300 hover:border-gray-500'
                  )}
                >
                  {cat === 'ALL' ? 'ALL' : formatLabel(cat)}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CasinoGames;
