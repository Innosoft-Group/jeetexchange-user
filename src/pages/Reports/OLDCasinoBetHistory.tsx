import BackButton from '@/components/common/BackButton';
import DataTable from '@/components/common/DataTable';
import DateFilter from '@/components/common/DateFilter';
import { useGetCasinoRoundHistoryQuery } from '@/store/api/casinoApi';
import React, { useEffect, useState } from 'react';
import { FaRegClock } from 'react-icons/fa';
import dayjs from 'dayjs';
import Pagination from '@/components/common/Pagination';
import { Icons } from '@/utils/Icons';
import { useClipboard } from '@/hooks';

function CasinoBetHistory() {
  const { copy } = useClipboard();
  const [fromDate, setFromDate] = useState<Date | undefined>(dayjs().subtract(7, 'day').toDate());
  const [toDate, setToDate] = useState<Date | undefined>(dayjs().toDate());
  const [currentPage, setCurrentPage] = useState(1);
  const [limit, setLimit] = useState(10);

  const startDate = fromDate ? dayjs(fromDate).startOf('day').toISOString() : '';
  const endDate = toDate ? dayjs(toDate).endOf('day').toISOString() : '';
  const { data, isLoading, error } = useGetCasinoRoundHistoryQuery({
    page: currentPage,
    limit: limit,
    ...(startDate && { fromDate: startDate }),
    ...(endDate && { toDate: endDate }),
  });

  useEffect(() => {
    setCurrentPage(1);
  }, [fromDate, toDate]);

  const columns = [
    {
      key: 'gameName',
      label: 'GAME NAME',
      render: (value: any) => (
        <div title={value} className="truncate max-w-[140px]">
          {value}
        </div>
      ),
    },
    { key: 'gameId', label: 'GAME ROUND ID' },
    {
      key: 'txnId',
      label: 'TRANSACTION ID',
      render: (value: any) => (
        <div title={value} className="max-w-[150px] inline-flex gap-x-2">
          <span className="truncate">{value}</span>
          <button onClick={() => copy(value)}>
            <Icons.copy />
          </button>
        </div>
      ),
    },
    { key: 'id', label: 'BET ID' },
    {
      key: 'totalBets',
      label: 'Bet Amount',
    },
    {
      key: 'totalWins',
      label: 'P/L',
      render: (value: any, row: any) => {
        const pl = (row?.totalWins ?? 0) - (row?.totalBets ?? 0);
        return (
          <div className={`w-[100px] ${pl > 0 ? 'text-primary' : 'text-red-500'}`}>
            {pl != 0 ? pl.toFixed(2) : '-'}
          </div>
        );
      },
    },
    {
      key: 'status',
      label: 'BET OUTCOME',
      render: (value: any) => (
        <div
          className={`max-w-[80px] text-center truncate px-2 py-1 rounded text-white uppercase ${
            value.toLowerCase() === 'won'
              ? 'bg-primary'
              : value.toLowerCase() === 'lost'
                ? 'bg-red-600'
                : value.toLowerCase() === 'pending'
                  ? 'bg-yellow-500'
                  : 'bg-gray-500'
          }`}
        >
          {value}
        </div>
      ),
    },
    {
      key: 'createdAt',
      label: 'DATE/TIME',
      render: (value: any, row: any) => dayjs(value).format('DD MMM YYYY, hh:mm A'),
    },
  ];

  return (
    <div className="p-2 lg:p-2.5 font-poppins font-medium">
      <BackButton />
      {/* Header */}
      <div className="border border-primary rounded-md my-2">
        <div className="bg-gradient-secondary sm:bg-primary flex items-center gap-2 text-sm font-semibold text-white rounded-t sm:rounded px-2 py-1">
          <FaRegClock className="" />
          <span>Casino Bet History</span>
        </div>

        <div className="flex items-center justify-end p-2 bg-gradient-secondary sm:bg-none">
          <DateFilter
            fromDate={fromDate}
            toDate={toDate}
            setFromDate={setFromDate}
            setToDate={setToDate}
          />
        </div>
      </div>

      {/* Table */}
      <DataTable columns={columns} data={data?.rounds ?? []} isLoading={isLoading} />

      {/* External Pagination for API Control */}
      <Pagination
        totalItems={data?.pagination?.totalItems || 0}
        currentPage={currentPage}
        pageSize={limit}
        onPageChange={(page) => setCurrentPage(page)}
        onPageSizeChange={(size) => {
          setLimit(size);
          setCurrentPage(1);
        }}
      />
    </div>
  );
}

export default CasinoBetHistory;
