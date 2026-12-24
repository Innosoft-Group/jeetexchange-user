export type BalanceCardProps = {
  title: string | string[];
  value?: string | number;
  rows?: { label: string; value: string | number }[];
};
export interface PaymentAccountsResponse {
  message?: string;
  data?: PaymentAccountsData;
  [key: string]: any;
}
export interface Pagination {
  currentPage: number;
  totalPage: number;
  totalItems: number;
  limit: number;
  hasNext?: boolean;
  hasPrev?: boolean;
}

export interface PaymentAccountsData {
  bkash?: EWalletAccount[];
  nagad?: EWalletAccount[];
  rocket?: EWalletAccount[];
  bank?: BankAccount[];
  [key: string]: any;
}

export interface BasePaymentAccount {
  id?: string;
  userId?: string;
  paymentMode?: string;
  accountType?: string;
  number?: string;
  accountNumber?: string | null;
  bankName?: string | null;
  accountHolder?: string | null;
  branchName?: string | null;
  districtName?: string | null;
  status?: string;
  createdAt?: string;
  updatedAt?: string;
  [key: string]: any;
}

export interface EWalletAccount extends BasePaymentAccount {
  paymentMode?: 'bKash' | 'Nagad' | 'Rocket' | string;
}

export interface BankAccount extends BasePaymentAccount {
  paymentMode?: 'Bank' | string;
}

export type PaymentAccount = EWalletAccount | BankAccount | Record<string, any>;
export interface CryptoPaymentOption {
  id: number;
  name: string;
  displayName: string;
  logo: string;
  symbol: string;
  ticker: string;
  decimals: number;
  cmcId: number;
  minTxnValue: string; // bigint string from backend
  estNetworkFee: string | null;
  usdRate: string;
  createdAt: string;
  updatedAt: string;
  networkId: number;
}
export type CryptoNetworkType = 'Bsc' | 'Tron' | 'Eth';

export interface CryptoNetwork {
  id: number;
  name: string;
  nativeCoinSymbol: string;
  nativeCoinDecimals: number;
  nativeCoinCmcId: number;
  nativeCoinUsdRate: string | null;
  coinType: number;
  type: CryptoNetworkType;
  syncedTillBlock: number | null;
  rpcUrl: string | null;
  createdAt: string;
  updatedAt: string;
  paymentOptions: CryptoPaymentOption[];
}
export interface CryptoNetworkResponse {
  data: CryptoNetwork[];
  message?: string;
  success?: boolean;
  pagination?: Pagination;
}
export interface PaymentOption {
  id: number;
  name: string;
  displayName: string;
  usdRate: string;
}

export interface Network {
  id: number;
  name: string;
  nativeCoinSymbol: string;
  paymentOptions: PaymentOption[];
}

export interface CryptoWallet {
  id: string;
  userId: string;
  walletAddress: string;
  qrImage: string;
  chain: string;
  network: Network;
  status: string;
  createdAt: string;
  updatedAt: string;
}
export interface CryptoWalletResponse {
  wallets: CryptoWallet[];
  message?: string;
  success?: boolean;
  pagination?: Pagination;
}
