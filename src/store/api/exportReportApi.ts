import { apiSlice } from './apiSlice';
import { Pagination } from './transactionApi';

export interface ExportReport {
  id: string;
  attachment: string;
  status: string;
  type: string;
  format: string;
  name: string;
  createdAt: string;
  updatedAt: string;
}

export interface ExportReportsResponse {
  data: ExportReport[];
  pagination: Pagination;
  success: boolean;
}

export interface ExportReportsParams {
  page?: number;
  limit?: number;
  search?: string;
  fromDate?: string;
  toDate?: string;
  format?: string;
  status?: string;
}

export const exportReportApi = apiSlice.injectEndpoints({
  endpoints: (build) => ({
    getExportReports: build.query<ExportReportsResponse, ExportReportsParams | void>({
      query: (params) => {
        const p = params || {};
        const queryParams: Record<string, string | number> = {};

        if (p.page !== undefined) queryParams.page = p.page;
        if (p.limit !== undefined) queryParams.limit = p.limit;
        if (p.search) queryParams.search = p.search;
        if (p.fromDate) queryParams.fromDate = p.fromDate;
        if (p.toDate) queryParams.toDate = p.toDate;
        if (p.format) queryParams.format = p.format;
        if (p.status) queryParams.status = p.status;

        return {
          url: '/exports/report/me',
          method: 'GET',
          params: { t: Date.now(), ...queryParams },
        };
      },
    }),
  }),
});

export const { useGetExportReportsQuery } = exportReportApi;
