import { CryptoWallet } from './deposit';

export interface AddBankAccountRequest {
  accountNumber: string;
  ifsc: string;
  accountHolder: string;
  accountType: 'Savings' | 'Current';
  bankName: string;
  selectType: string;
  minAmount?: number;
  maxAmount?: number;
}

export interface AddBankAccountResponse {
  success?: boolean;
  status?: boolean;
  message: string;
  data?: unknown;
}

export interface AddUPIAccountRequest {
  upiId: string;
  number: string;
  name: string;
  type: 'QR1';
  qrCode?: string;
  minAmount?: number;
  maxAmount?: number;
}

export interface AddUPIAccountResponse {
  success?: boolean;
  status?: boolean;
  message: string;
  data?: unknown;
}

export interface BankAccount {
  id: string;
  userId: string;
  adminId: string | null;
  accountNumber: string;
  ifsc: string;
  accountHolder: string;
  accountType: string;
  status: string;
  bankName: string | null;
  selectType: string | null;
  minDepositAmount: number | null;
  maxDepositAmount: number | null;
  deletedAt: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface BankAccountsResponse {
  status: boolean;
  message: string;
  banks: BankAccount[];
  pagination: {
    currentPage: number;
    totalPage: number;
    totalItems: number;
    limit: number;
  };
}

export interface DeleteAccountResponse {
  status: boolean;
  message: string;
}

export interface DepositWithdrawRequest {
  type: 'Credit' | 'Debit';
  amount: number;
  bankId?: number;
  UTR?: string;
  image?: string;
  method: 'upi' | 'bank' | 'crypto';
  UPI?: number;
}

export interface DepositWithdrawItem {
  id: string;
  userId: string;
  type: 'Debit' | 'Credit';
  amount: string;
  status: 'Pending' | 'Approved' | 'Rejected' | 'Confirmed' | 'Failed';
  image: string | null;
  transactionCode: string | null;
  transactionHash: string | null;
  upiId: string | null;
  bankId: string | null;
  cryptoId: string | null;
  conversionRate: string | null;
  remark: string | null;
  statusUpdatedAt: string;
  bankerId: string | null;
  createdAt: string;
  updatedAt: string;
  digitalPaymentId: string | null;
  bank: BankAccount | null;
  upi: UpiDetails | null;
  crypto: CryptoWallet;
}

export interface DepositWithdrawResponse {
  message: string;
  data: DepositWithdrawItem[];
  pagination: {
    totalItems: number;
    limit: number;
    currentPage: number;
    totalPage: number;
  };
}

export interface DepositWithdrawQueryParams {
  page?: number;
  limit?: number;
  fromDate?: string;
  toDate?: string;
  status?: 'Pending' | 'Confirmed' | 'Failed' | 'Approved' | 'Rejected';
  type?: 'Debit' | 'Credit';
  isUpi?: boolean;
  isBank?: boolean;
}

export interface UploadFileResponse {
  url: string;
  meta: {
    originalname: string;
    filename: string;
    mimetype: string;
    size: number;
  };
}

export interface UpiDetails {
  id: string;
  userId: string;
  upiId: string;
  status: 'Active' | 'Inactive';
  createdAt: string;
  updatedAt: string;
}

export interface UpiAccount {
  id: string;
  userId: string;
  adminId: string | null;
  name: string;
  upiId: string;
  number: string;
  qrCode: string;
  status: 'Active' | 'Inactive';
  type: string;
  minAmount: number | null;
  maxAmount: number | null;
  deletedAt: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface UpiAccountResponse {
  status: boolean;
  message: string;
  upi: UpiAccount[];
  pagination: {
    currentPage: number;
    totalPage: number;
    totalItems: number;
    limit: number;
  };
}

export interface CreateDepositWithdrawResponse {
  status?: boolean;
  success?: boolean;
  message: string;
  data?: unknown;
}

export interface CreateUpiTransactionResponse {
  status?: boolean;
  success?: boolean;
  message: string;
  data?: unknown;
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
  type: string;
  syncedTillBlock: number | null;
  rpcUrl: string | null;
  createdAt: string;
  updatedAt: string;
  paymentOptions: PaymentOption[];
}

export interface DepositCryptoAccount {
  id: string;
  userId: string | null;
  adminId: string;
  walletAddress: string;
  qrImage: string;
  chain: string;
  minDepositAmount: string;
  maxDepositAmount: string;
  status: string;
  deletedAt: string | null;
  createdAt: string;
  updatedAt: string;
  networkId: number;
  network: CryptoNetwork;
}
export interface DepositAccountResponse {
  status: boolean;
  message: string;
  Bank: DepositBankAccount[];
  Upi: DepositUpiAccount[];
  Crypto: DepositCryptoAccount[];
}

export interface DepositBankAccount {
  id: string;
  userId: string | null;
  adminId: string | null;
  accountNumber: string;
  ifsc: string;
  accountHolder: string;
  accountType: string;
  status: string;
  bankName: string;
  selectType: string;
  minDepositAmount: string;
  maxDepositAmount: string;
  deletedAt: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface DepositUpiAccount {
  id: string;
  userId: string | null;
  adminId: string | null;
  name: string | null;
  upiId: string;
  number: string | null;
  qrCode: string;
  status: string;
  type: string;
  minAmount: string;
  maxAmount: string;
  deletedAt: string | null;
  createdAt: string;
  updatedAt: string;
}
