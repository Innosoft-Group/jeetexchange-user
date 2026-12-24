import { apiSlice } from './apiSlice';

export interface CommissionBet {
  id: string;
  marketName: string;
  marketType: string;
  amount: number;
  payout: number;
  settledAt: string;
}

export interface Commission {
  id: string;
  betId: string;
  userId: string;
  agentId: string | null;
  grossWinning: number;
  commissionPercent: number;
  commissionAmount: number;
  status: string;
  processedAt: string | null;
  createdAt: string;
  updatedAt: string;
  bet: CommissionBet;
}

export interface CommissionMeta {
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

export interface CommissionSummary {
  totalCommissionDeducted: number;
}

export interface CommissionResponse {
  success: boolean;
  data: Commission[];
  meta: CommissionMeta;
  summary: CommissionSummary;
}

export interface CommissionParams {
  page?: number;
  limit?: number;
  fromDate?: string;
  toDate?: string;
  status?: string;
}

export const commissionApi = apiSlice.injectEndpoints({
  endpoints: (build) => ({
    getMyCommissions: build.query<CommissionResponse, CommissionParams | void>({
      query: (params) => {
        const p = params || {};
        const queryParams: Record<string, string | number> = {};

        if (p.page !== undefined) queryParams.page = p.page;
        if (p.limit !== undefined) queryParams.limit = p.limit;
        if (p.fromDate) queryParams.fromDate = p.fromDate;
        if (p.toDate) queryParams.toDate = p.toDate;
        if (p.status) queryParams.status = p.status;

        return {
          url: '/match-odds-commission/my-commissions',
          method: 'GET',
          params: { t: Date.now(), ...queryParams },
        };
      },
    }),
  }),
});

export const { useGetMyCommissionsQuery, useLazyGetMyCommissionsQuery } = commissionApi;
