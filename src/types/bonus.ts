export interface BonusApplicantItem {
  id: number;
  userId: string;
  bonusId: number;
  triggerEvent: string;
  awardedAmount: number;
  turnoverRequired: number;
  turnoverCompleted: number;
  awardedAt: string;
  expireAt: string | null;
  status: string;
  timesClaimed: number;
  timesRejected: number;
  createdAt: string;
  rejectReason: string;

  user: {
    id: string;
    username: string | null;
  };

  bonus: {
    id: number;
    name: string;
    category: string;
    releaseType: string;
    installments: number | null;
  };

  installments: {
    id: number;
    installmentNo: number;
    amount: number;
    releaseDate: string | null;
    status: string;
    rejectReason: string | null;
  }[];
}

export interface Pagination {
  currentPage: number;
  totalPages: number;
  totalItems: number;
  limit: number;
}

export interface BonusApplicantsResponse {
  bonusApplicants: BonusApplicantItem[];
  pagination: Pagination;
}

export type BonusApplicantStatus =
  | 'PENDING'
  | 'APPROVED'
  | 'REJECTED'
  | 'ACTIVE'
  | 'COMPLETED'
  | 'CANCELLED'
  | 'EXPIRED'
  | 'CLAIMED';

export type BonusCategory = 'JoiningBonus' | 'DepositBonus' | 'ReferralBonus';
export type ReleaseType = 'FIXED' | 'PERCENTAGE';

export interface GetBonusApplicantsQuery {
  page?: number;
  limit?: number;
  fromDate?: string;
  toDate?: string;
  username?: string;
  status?: BonusApplicantStatus;
  category?: BonusCategory;
  releaseType?: ReleaseType;
  userId?: number;
  search?: string; // bonus name
}
