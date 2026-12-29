import { useState, useEffect, useRef, useCallback, useMemo } from 'react';
import {
  useCreateCasinoSessionMutation,
  useGetCasinoCategoriesQuery,
  useLazyGetCasinoGamesQuery,
} from '@/store/api/casinoApi';
import { useAddToFavoriteMutation } from '@/store/api/casinoHomePageApi';
import { debounce, getPlatform } from '@/utils';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { RootState } from '@/store';
import { useIsAuthenticated } from '@/hooks/redux';
import { useIsDemoUser } from './redux';
import { clearCasinoGameDetail, setIsUrlFetched } from '@/store/slices/casinoGameDetailSlice';
import { toast } from 'react-toastify';
import { CASINO_PLAY_ENABLED, showCasinoUnavailableMessage } from '@/utils/casinoAvailability';
import { CASINO_PAGE_PROVIDERS, CasinoPageType } from '@/utils/casinoProviders';

export const useCasinoGames = (pageType: CasinoPageType) => {
  // --- State ---
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedProvider, setSelectedProvider] = useState('ALL');
  const [selectedCategory, setSelectedCategory] = useState('ALL');
  const [allGames, setAllGames] = useState<any[]>([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const [failedImages, setFailedImages] = useState<Set<number>>(new Set());
  const [gameUrl, setGameUrl] = useState<string | null>(null);
  const [isIframeLoaded, setIsIframeLoaded] = useState(false);

  // --- Refs ---
  const observerTarget = useRef<HTMLDivElement | null>(null);
  const pageRef = useRef(1); // Tracks actual page to prevent stale closure bugs

  // --- Hooks & Selectors ---
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const isDemoUser = useIsDemoUser();
  const isAuthenticated = useIsAuthenticated();
  const userId = useSelector((s: RootState) => s.user?.profile?.id);
  const gameId = useSelector((s: RootState) => s.casino.selectedGame?.id);
  const gameProviderName = useSelector((s: RootState) => s.casino.selectedGame?.gameProviderName);

  // --- Fixed page providers (static, no longer fetched from API) ---
  const pageProviders = useMemo(() => CASINO_PAGE_PROVIDERS[pageType], [pageType]);

  const resolvedProviders = useMemo(
    () => (selectedProvider === 'ALL' ? pageProviders : [selectedProvider]),
    [selectedProvider, pageProviders]
  );

  // --- API Queries ---
  const [fetchGames, { isFetching, isLoading, error }] = useLazyGetCasinoGamesQuery();
  const { data: categoriesData } = useGetCasinoCategoriesQuery({ provider: resolvedProviders });
  const [addToFavorite] = useAddToFavoriteMutation();
  const [createSession, { isLoading: sessionLoading }] = useCreateCasinoSessionMutation();

  // --- Memoized Lists ---
  const categoryList = useMemo(
    () => ['ALL', ...(categoriesData?.games ?? [])],
    [categoriesData?.games]
  );

  const providerList = useMemo(
    () => [
      { id: -1, name: 'ALL' },
      ...pageProviders.map((name, idx) => ({ id: idx, name })),
    ],
    [pageProviders]
  );

  // Reset search/provider/category selection whenever the page (and therefore fixed provider set) changes
  useEffect(() => {
    setSearchTerm('');
    setSelectedProvider('ALL');
    setSelectedCategory('ALL');
  }, [pageType]);

  // --- Core Fetch Logic ---
  const loadGames = useCallback(
    async (page: number, isNewFilter: boolean = false) => {
      try {
        const result = await fetchGames({
          provider: resolvedProviders,
          category: selectedCategory !== 'ALL' ? selectedCategory : undefined,
          page,
          limit: 30,
          search: searchTerm || undefined,
          userId,
          status: 'ACTIVE',
        }).unwrap();

        const games = result?.games ?? [];
        if (isNewFilter) {
          setAllGames(games);
        } else {
          setAllGames((prev) => {
            const existingIds = new Set(prev.map((g) => g.id));
            const uniqueNewGames = games.filter((g: any) => !existingIds.has(g.id));
            return [...prev, ...uniqueNewGames];
          });
        }

        const totalPages = result?.pagination?.totalPage || 1;
        setHasMore(page < totalPages);
      } catch (err) {
        console.error('Failed to load games:', err);
        setHasMore(false);
      }
    },
    [resolvedProviders, selectedCategory, searchTerm, userId, fetchGames]
  );

  // --- Handlers ---
  const handleProviderSelect = useCallback((id: string | number, provider: string) => {
    setSelectedProvider(provider);
  }, []);

  const handleToggleFavorite = useCallback(
    async (id: number, isFav: boolean) => {
      if (isDemoUser) {
        toast.error('This feature is not available for demo users.');
        return;
      }
      if (!isAuthenticated) {
        navigate('/login');
        return;
      }
      try {
        const status = isFav ? 'UNFAVORITE' : 'FAVORITE';
        const result: any = await addToFavorite({ id, status }).unwrap();
        toast.success(result?.message || 'Favorite updated!');
        setAllGames((prev) => prev.map((g) => (g.id === id ? { ...g, isFavorite: !isFav } : g)));
      } catch (err: any) {
        toast.error(err?.data?.message || 'Failed to update favourite');
      }
    },
    [addToFavorite, isDemoUser, isAuthenticated, navigate]
  );

  const handleGameClick = useCallback(
    async (id: number, provider?: string) => {
      if (!CASINO_PLAY_ENABLED) {
        showCasinoUnavailableMessage();
        return;
      }
      if (isDemoUser) {
        toast.error('Demo users are not allowed to play casino games.');
        return;
      }
      if (!isAuthenticated) {
        navigate('/login');
        return;
      }
      const toastId = toast.loading('Loading game...');
      try {
        const result: any = await createSession({ id, platform: getPlatform(), provider }).unwrap();
        if (result?.url) {
          setGameUrl(result.url);
          setIsIframeLoaded(true);
          dispatch(setIsUrlFetched(true));
          toast.dismiss(toastId);
        } else {
          toast.update(toastId, {
            render: result?.message || 'Failed to create game session',
            type: 'error',
            isLoading: false,
            autoClose: 3000,
          });
        }
      } catch (err: any) {
        toast.update(toastId, {
          render: err?.data?.message || 'Failed to create game session',
          type: 'error',
          isLoading: false,
          autoClose: 3000,
        });
      }
    },
    [createSession, dispatch, isDemoUser, isAuthenticated, navigate]
  );

  // --- Effects ---

  // Handle Search/Filter resets
  useEffect(() => {
    pageRef.current = 1;
    setCurrentPage(1);
    setHasMore(true);
    loadGames(1, true);

    // Auto-scroll to top when filters change
    if (observerTarget.current) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [selectedProvider, selectedCategory, searchTerm, loadGames]);

  // Infinite Scroll Intersection Observer
  useEffect(() => {
    if (!hasMore || isFetching || isLoading) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting && hasMore && !isFetching) {
          const nextPage = pageRef.current + 1;
          pageRef.current = nextPage;
          setCurrentPage(nextPage);
          loadGames(nextPage, false);
        }
      },
      { rootMargin: '300px' }
    );

    const target = observerTarget.current;
    if (target) observer.observe(target);

    return () => {
      if (target) observer.unobserve(target);
    };
  }, [hasMore, isFetching, isLoading, loadGames]);

  // Auto-open game if coming from deep links/other pages
  useEffect(() => {
    if (gameId) handleGameClick(gameId, gameProviderName);
    return () => {
      dispatch(clearCasinoGameDetail());
    };
  }, [gameId, gameProviderName, handleGameClick, dispatch]);

  const debouncedSearch = useRef(debounce((value: string) => setSearchTerm(value), 500)).current;

  return {
    searchTerm,
    selectedProvider,
    setSelectedProvider,
    selectedCategory,
    setSelectedCategory,
    allGames,
    currentPage,
    hasMore,
    failedImages,
    setFailedImages,
    gameUrl,
    setGameUrl,
    setIsIframeLoaded,
    isIframeLoaded,
    sessionLoading,
    observerTarget,
    dispatch,
    categoryList,
    providerList,
    isLoading,
    isFetching,
    error,
    handleProviderSelect,
    handleGameClick,
    handleToggleFavorite,
    debouncedSearch,
  };
};
