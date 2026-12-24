export type DepositWithdrawType = 'ewallet' | 'bank' | 'crypto' | null;

export interface ActiveBankerWallet {
  id?: string;
  userId?: string;
  paymentMode?: string;
  accountType?: string;
  number?: string | null;
  maxDepositAmount?: number | null;
  minDepositAmount?: number | null;
  accountNumber?: string | null;
  bankName?: string | null;
  accountHolder?: string | null;
  branchName: string;
  districtName: string;
  distict?: string;
  status?: string;
  iban?: string;
  createdAt?: string;
  updatedAt?: string;
  [key: string]: any;
}

export interface ActiveBankerCrypto {
  id?: string;
  userId?: string;
  walletAddress?: string;
  chain?: string;
  status?: string;
  createdAt?: string;
  updatedAt?: string;
  qr: string;
  [key: string]: any;
}

export interface PaymentOption {
  id: number;
  name: string;
  displayName: string;
  logo: string;
  symbol: string;
  ticker: string;
  decimals: number;
  cmcId: number;
  minTxnValue: string;
  estNetworkFee: string | null;
  usdRate: string;
  createdAt: string;
  updatedAt: string;
  networkId: number;
}
export interface CryptoNetwork {
  id: number;
  name: string;
  nativeCoinSymbol: string;
  nativeCoinDecimals: number;
  nativeCoinCmcId: number;
  nativeCoinUsdRate: string | null;
  coinType: number;
  type: 'Bsc' | 'Tron' | string;
  syncedTillBlock: number | null;
  rpcUrl: string | null;
  createdAt: string;
  updatedAt: string;
  paymentOptions: PaymentOption[];
}
export interface CryptoWallet {
  id: string;
  userId: string | null;
  adminId: string;
  walletAddress: string;
  qrImage: string;
  chain: string;
  minDepositAmount: number | null;
  maxDepositAmount: number | null;
  status: 'Active' | 'Inactive';
  deletedAt: string | null;
  createdAt: string;
  updatedAt: string;
  networkId: number;
  network: CryptoNetwork;
}

export interface ActiveBankerPaymentConfig {
  Debit?: PaymentTypeConfig;
  Credit?: PaymentTypeConfig;
}

export interface PaymentTypeConfig {
  EWallet?: TransactionMethodConfig;
  Bank?: TransactionMethodConfig;
  Crypto?: TransactionMethodConfig;
}

export interface TransactionMethodConfig {
  minAmount?: string;
  maxAmount?: string;
  conversionRate?: string;
}

// digital payment
export interface DigitalPayment {
  id?: string;
  userId?: string;
  paymentMode?: string;
  accountType?: string;
  number?: string | null;
  accountNumber?: string | null;
  bankName?: string | null;
  accountHolder?: string | null;
  status?: string;
  createdAt?: string;
  updatedAt?: string;
  [key: string]: any; // dynamic keys
}

// crypto
export interface CryptoInfo {
  id?: string;
  userId?: string;
  walletAddress?: string;
  chain?: string;
  status?: string;
  createdAt?: string;
  updatedAt?: string;
  [key: string]: any; // dynamic keys
}

// each deposit/withdraw item
export interface DepositWithdrawItem {
  id?: string;
  userId?: string;
  type?: string;
  amount?: string;
  status?: string;
  image?: string | null;
  transactionCode?: string | null;
  upiId?: string | null;
  bankId?: string | null;
  cryptoId?: string | null;
  conversionRate?: string | null;
  bankerId?: string;
  createdAt?: string;
  updatedAt?: string;

  digitalPaymentId?: string | null;
  digitalPayment?: DigitalPayment | null;

  crypto?: CryptoInfo | null;

  [key: string]: any; // dynamic keys
}

// pagination type
export interface Pagination {
  totalItems?: number;
  limit?: number;
  currentPage?: number;
  totalPage?: number;
  [key: string]: any;
}

// main response
export interface MyDepositWithdrawResponse {
  message?: string;
  data?: DepositWithdrawItem[];
  pagination?: Pagination;
  [key: string]: any;
}

export interface ActiveBankerResponse {
  banker?: {
    id?: string;
    userId?: string;
  };
  accounts?: {
    wallet?: ActiveBankerWallet[];
    bank?: ActiveBankerWallet[];
    cryptoWallet?: ActiveBankerCrypto;
  };
  paymentConfig?: ActiveBankerPaymentConfig;
  [key: string]: any;
}

export interface CreateDepositWithdrawReq {
  type: 'Debit' | 'Credit';
  amount: number;
  digitalPaymentId?: number;
  image?: string;
  UTR?: string;
  cryptoId?: number;
}

export interface CreateAccountDepositReq {
  type: 'Debit' | 'Credit';
  amount: number;
  bankId?: number;
  image?: string;
  UTR?: string;
}

export interface CreateCryptoDepositWithdrawPayload {
  type: 'Credit' | 'Debit';
  amount: number;
  cryptoId: number;
  image?: string;
  transactionCode?: string;
}
export interface BankAccount {
  id: string;
  accountHolder: string;
  accountNumber: string;
  bankName: string;
  branchName: string;
  distict: string;
  selectType: string; // Account1 | Account2 | Account3
  minDepositAmount: string;
  maxDepositAmount: string;
}
