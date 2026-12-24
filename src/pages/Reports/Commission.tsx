import React, { useState } from 'react';
import dayjs from 'dayjs';
import { useGetMyCommissionsQuery } from '@/store/api/commissionApi';
import DatePickerInput from '@/components/common/DatePickerInput';
import PageHeading from '@/components/common/PageHeading';
import Pagination from '@/components/common/Pagination';
import PageSizeSelector from '@/components/common/PageSizeSelector';

const statusOptions = [
  { label: 'ALL', value: 'ALL' },
  { label: 'Pending', value: 'Pending' },
  { label: 'Paid', value: 'Paid' },
  { label: 'Skipped', value: 'Skipped' },
  { label: 'Voided', value: 'Voided' },
  { label: 'Rolledback', value: 'Rolledback' },
];

const statusColorClass = (status?: string) => {
  switch (status?.toLowerCase()) {
    case 'paid':
      return 'text-[#05A30B] dark:text-[#2eff36]';
    case 'pending':
      return 'text-[#e09518]';
    case 'skipped':
      return 'text-gray-500';
    case 'voided':
      return 'text-red-500';
    case 'rolledback':
      return 'text-orange-500';
    default:
      return 'text-black dark:text-white';
  }
};

function Commission() {
  const [status, setStatus] = useState('ALL');
  const [fromDate, setFromDate] = useState(dayjs().subtract(25, 'day').format('DD/MM/YYYY HH:mm'));
  const [toDate, setToDate] = useState(dayjs().format('DD/MM/YYYY HH:mm'));
  const [appliedFrom, setAppliedFrom] = useState(
    dayjs().subtract(25, 'day').startOf('day').toISOString()
  );
  const [appliedTo, setAppliedTo] = useState(dayjs().endOf('day').toISOString());
  const [limit, setLimit] = useState(25);
  const [page, setPage] = useState(1);

  const { data, isLoading, isFetching } = useGetMyCommissionsQuery({
    page,
    limit,
    status: status !== 'ALL' ? status : undefined,
    fromDate: appliedFrom,
    toDate: appliedTo,
  });

  const commissions = data?.data ?? [];
  const totalItems = data?.meta?.total ?? 0;
  const totalCommissionDeducted = Number(data?.summary?.totalCommissionDeducted ?? 0).toFixed(2);

  const handleGo = () => {
    const parsed = (str: string) => {
      const parts = str.split(' ');
      const datePart = parts[0] ?? '';
      const timePart = parts[1] ?? '00:00';
      const [dd, mm, yyyy] = datePart.split('/');
      return dayjs(`${yyyy}-${mm}-${dd}T${timePart}`);
    };
    setAppliedFrom(parsed(fromDate).toISOString());
    setAppliedTo(parsed(toDate).toISOString());
    setPage(1);
  };

  const handleReset = () => {
    const defaultFrom = dayjs().subtract(25, 'day');
    const defaultTo = dayjs();
    setFromDate(defaultFrom.format('DD/MM/YYYY HH:mm'));
    setToDate(defaultTo.format('DD/MM/YYYY HH:mm'));
    setAppliedFrom(defaultFrom.startOf('day').toISOString());
    setAppliedTo(defaultTo.endOf('day').toISOString());
    setStatus('ALL');
    setPage(1);
  };

  return (
    <div className="mt-1  md:mx-2 mb-[15px] md:mb-6 font-sans text-sm text-black dark:bg-darkPanelBg bg-white  pb-10  shadow-sm rounded-b-[6px]">
      <PageHeading title="Commission" className="text-black dark:text-white" />

      {/* Filter row */}
      <div className=" bg-white dark:bg-darkPanelBg py-2 flex flex-wrap xl:flex-nowrap gap-6">
        {/* Status dropdown */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:flex md:flex-1 gap-2 md:gap-6 w-full md:w-fit px-0.5 md:px-0">
          <select
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            className="border border-[#fec733] rounded px-2 py-1 text-sm bg-white w-full md:max-w-[255px] lg:min-w-[140px] h-fit dark:border-white dark:bg-transparent dark:text-white "
          >
            {statusOptions.map((o) => (
              <option className="dark:text-black" key={o.value} value={o.value}>
                {o.label}
              </option>
            ))}
          </select>

          {/* From datetime */}
          <DatePickerInput
            value={fromDate}
            onChange={setFromDate}
            wrapperClassName="!w-full md:!max-w-[255px] block"
          />

          {/* To datetime */}
          <DatePickerInput
            value={toDate}
            onChange={setToDate}
            wrapperClassName="!w-full md:!max-w-[255px] block"
          />

          {/* Go */}
          <div className="flex  gap-1.5">
            <button
              onClick={handleGo}
              style={{
                background: 'linear-gradient(180deg, #fec733, #253926)',
                border: '1px solid #fec733',
              }}
              className="text-white text-[12px] h-[30px] px-5 rounded-[5px] leading-[15px]"
            >
              Go
            </button>

            {/* Reset */}
            <button
              onClick={handleReset}
              style={{
                background: 'linear-gradient(180deg, #fec733, #253926)',
                border: '1px solid #fec733',
              }}
              className="text-white text-[12px] h-[30px] px-5 rounded-[5px] leading-[15px]"
            >
              Reset
            </button>
          </div>
        </div>

        {/* Total commission deducted */}
        <div className="dark:text-white border-t border-black dark:border-white text-sm w-full max-w-[393px]">
          <div className="flex">
            <span className="border-b border-x border-black dark:border-white px-3 py-0.5 w-3/4 text-[12px]">
              Total Commission Deducted
            </span>
            <span className="border-b border-r border-black dark:border-white px-3 py-0.5 flex-1 text-right text-[12px]">
              {isLoading ? '...' : totalCommissionDeducted}
            </span>
          </div>
        </div>
      </div>

      {/* Entries row */}
      <div className=" bg-white dark:bg-darkPanelBg  py-2 flex items-center gap-1 md:gap-2">
        {/* Page size selector */}
        <div className="ml-auto">
          <PageSizeSelector
            pageSize={limit}
            pageSizeOptions={[25, 50, 100]}
            onPageSizeChange={(size) => {
              setLimit(size);
              setPage(1);
            }}
          />
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto  ">
        <table className="w-full text-[12px] border-collapse max-md:min-w-[600px]">
          <thead>
            <tr
              style={{ background: 'linear-gradient(#fec733, #fbac40)' }}
              className="text-black dark:text-white"
            >
              <th className="text-left p-[6px] leading-[14px] border border-[#e09518] font-medium">
                Date
              </th>
              <th className="text-left p-[6px] leading-[14px] border border-[#e09518] font-medium">
                Market
              </th>
              <th className="text-left p-[6px] leading-[14px] border border-[#e09518] font-medium">
                Bet Amount
              </th>
              <th className="text-left p-[6px] leading-[14px] border border-[#e09518] font-medium">
                Payout
              </th>
              <th className="text-left p-[6px] leading-[14px] border border-[#e09518] font-medium">
                Gross Winning
              </th>
              <th className="text-left p-[6px] leading-[14px] border border-[#e09518] font-medium">
                Commission %
              </th>
              <th className="text-left p-[6px] leading-[14px] border border-[#e09518] font-medium">
                Commission Amount
              </th>
              <th className="text-left p-[6px] leading-[14px] border border-[#e09518] font-medium">
                Status
              </th>
            </tr>
          </thead>
          <tbody className="text-black dark:text-white">
            {isLoading || isFetching ? (
              Array.from({ length: limit }).map((_, i) => (
                <tr key={i} className="bg-white dark:bg-transparent">
                  {Array.from({ length: 8 }).map((__, j) => (
                    <td key={j} className="p-[6px] leading-[14px] border border-gray-200">
                      <div className="h-4 bg-gray-200 animate-pulse rounded w-3/4" />
                    </td>
                  ))}
                </tr>
              ))
            ) : commissions.length === 0 ? (
              <tr>
                <td colSpan={8} className="text-center py-6 text-gray-500 dark:text-white">
                  No data available
                </td>
              </tr>
            ) : (
              commissions.map((c, i) => {
                const date = c.bet?.settledAt
                  ? dayjs(c.bet.settledAt).format('D/M/YYYY, h:mm:ss a')
                  : '-';
                const betAmount = Number(c.bet?.amount ?? 0).toFixed(2);
                const payout = Number(c.bet?.payout ?? 0).toFixed(2);
                const grossWinning = Number(c.grossWinning ?? 0).toFixed(2);
                const commissionPercent = Number(c.commissionPercent ?? 0).toFixed(2);
                const commissionAmount = Number(c.commissionAmount ?? 0).toFixed(2);

                return (
                  <tr
                    key={c.id}
                    className={
                      i % 2 === 0 ? 'bg-white dark:bg-darkPanelBg' : 'bg-white dark:bg-darkPanelBg'
                    }
                  >
                    <td className="p-[6px] leading-[14px] border border-gray-200 whitespace-nowrap font-medium">
                      {date}
                    </td>
                    <td className="p-[6px] leading-[14px] border border-gray-200 font-medium">
                      {c.bet?.marketName ?? '-'}
                    </td>
                    <td className="p-[6px] leading-[14px] border border-gray-200 text-right font-medium">
                      {betAmount}
                    </td>
                    <td className="p-[6px] leading-[14px] border border-gray-200 text-right font-medium">
                      {payout}
                    </td>
                    <td className="p-[6px] leading-[14px] border border-gray-200 text-right font-medium">
                      {grossWinning}
                    </td>
                    <td className="p-[6px] leading-[14px] border border-gray-200 text-right font-medium">
                      {commissionPercent}
                    </td>
                    <td className="p-[6px] leading-[14px] border border-gray-200 text-right font-medium">
                      {commissionAmount}
                    </td>
                    <td className="p-[6px] leading-[14px] border border-gray-200 font-medium">
                      <span className={statusColorClass(c.status)}>{c.status}</span>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>

      <Pagination
        totalItems={totalItems}
        currentPage={page}
        pageSize={limit}
        pageSizeOptions={[10, 25, 50, 100]}
        onPageChange={setPage}
        onPageSizeChange={(size) => {
          setLimit(size);
          setPage(1);
        }}
        showEntriesInfo
      />
    </div>
  );
}

export default Commission;
