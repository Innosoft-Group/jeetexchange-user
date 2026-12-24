/* =========================================================
   Banner Types & Interfaces (Single File)
   ========================================================= */

/* ---------- Platform Types ---------- */
export type BannerPlatform = 'WebBanner' | 'AppBanner';

/* ---------- Web Banner Types ---------- */
export type WebBannerType =
  | 'MainBanner'
  | 'SideBanner'
  | 'HomeBanner'
  | 'SecondaryBanner'
  | 'WelcomeBanner'
  | 'PromotionBanner'
  | 'SportBanner';

/* ---------- App Banner Types ---------- */
export type AppBannerType = 'AppBanner';

/* ---------- Combined Banner Type ---------- */
export type BannerType = WebBannerType | AppBannerType;

/* =========================================================
   Core Banner Interface
   ========================================================= */
export interface Banner {
  id: number;
  name: string;
  heading: string | null;
  description: string | null;
  size: string; // e.g. "955px × 203px"
  image: string; // image URL
  type: BannerType;
  platform: BannerPlatform;
  isPubliced: boolean;
  createdAt: string; // ISO string
  updatedAt: string; // ISO string
}

/* =========================================================
   Banner Category Interfaces
   ========================================================= */

/* ---------- Web Banner Categories ---------- */
export interface WebBannerCategories {
  MainBanner?: Banner[];
  SideBanner?: Banner[];
  HomeBanner?: Banner[];
  SecondaryBanner?: Banner[];
  WelcomeBanner?: Banner[];
  PromotionBanner?: Banner[];
  SportBanner?: Banner[];
}

/* ---------- App Banner Categories ---------- */
export interface AppBannerCategories {
  AppBanner?: Banner[];
  SideBanner?: Banner[];
  HomeBanner?: Banner[];
  SecondaryBanner?: Banner[];
  WelcomeBanner?: Banner[];
  PromotionBanner?: Banner[];
  SportBanner?: Banner[];
}

/* =========================================================
   API Response Interfaces
   ========================================================= */

/* ---------- API Data Wrapper ---------- */
export interface BannerResponseData {
  WebBanner?: WebBannerCategories;
  AppBanner?: AppBannerCategories;
}

/* ---------- Final API Response ---------- */
export interface BannerResponse {
  count: number;
  data: BannerResponseData;
}

export interface GetBannersParams {
  platform?: BannerPlatform;
  type?: BannerType;
  page?: number;
  limit?: number;
}

// Alert Notification API
export interface NotifictionsResponse {
  data: {
    Alert: {
      id: number;
      title: string;
      body: string;
      type: 'Alert';
      data: Record<string, unknown>;
      isActive: boolean;
      createdAt: string;
      updatedAt: string;
    }[];
  };
  pagination: {
    total: number;
    limit: number;
    currentPage: number;
    totalPage: number;
  };
}
