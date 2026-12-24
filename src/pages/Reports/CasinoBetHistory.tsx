import React, { useState } from 'react';
import dayjs from 'dayjs';
import { useGetCasinoRoundHistoryQuery } from '@/store/api/casinoApi';
import { useClipboard } from '@/hooks';
import { showToastMessage } from '@/helpers';
import { Icons } from '@/utils/Icons';
import DatePickerInput from '@/components/common/DatePickerInput';
import PageHeading from '@/components/common/PageHeading';
import Pagination from '@/components/common/Pagination';
import PageSizeSelector from '@/components/common/PageSizeSelector';

function CasinoBetHistory() {
  const { copy } = useClipboard();
  const [fromDate, setFromDate] = useState(dayjs().subtract(7, 'day').format('DD/MM/YYYY HH:mm'));
  const [toDate, setToDate] = useState(dayjs().format('DD/MM/YYYY HH:mm'));
  const [appliedFrom, setAppliedFrom] = useState(
    dayjs().subtract(7, 'day').startOf('day').toISOString()
  );
  const [appliedTo, setAppliedTo] = useState(dayjs().endOf('day').toISOString());
  const [limit, setLimit] = useState(25);
  const [page, setPage] = useState(1);

  const { data, isLoading, isFetching } = useGetCasinoRoundHistoryQuery({
    page,
    limit,
    fromDate: appliedFrom,
    toDate: appliedTo,
  });

  const rounds = (data?.rounds ?? []) as any[];
  const totalItems = data?.pagination?.totalItems ?? 0;

  const parseDate = (str: string) => {
    const [datePart = '', timePart = '00:00'] = str.split(' ');
    const [dd, mm, yyyy] = datePart.split('/');
    return dayjs(`${yyyy}-${mm}-${dd}T${timePart}`);
  };

  const handleGo = () => {
    setAppliedFrom(parseDate(fromDate).toISOString());
    setAppliedTo(parseDate(toDate).toISOString());
    setPage(1);
  };

  const handleReset = () => {
    const defaultFrom = dayjs().subtract(7, 'day');
    const defaultTo = dayjs();
    setFromDate(defaultFrom.format('DD/MM/YYYY HH:mm'));
    setToDate(defaultTo.format('DD/MM/YYYY HH:mm'));
    setAppliedFrom(defaultFrom.startOf('day').toISOString());
    setAppliedTo(defaultTo.endOf('day').toISOString());
    setPage(1);
  };

  const statusBadgeClass = (status: string) => {
    switch ((status ?? '').toLowerCase()) {
      case 'won':
        return 'bg-green-600';
      case 'lost':
        return 'bg-red-600';
      case 'pending':
        return 'bg-yellow-500';
      default:
        return 'bg-gray-500';
    }
  };

  return (
    <div className="mt-1  md:mx-2 mb-[15px] md:mb-6 font-sans text-sm text-black dark:bg-darkPanelBg bg-white  pb-10  shadow-sm rounded-b-[6px]">
      <PageHeading title="Casino Bet History" className="text-black dark:text-white" />

      {/* Filter row */}
      <div className="bg-white dark:bg-darkPanelBg py-2 grid grid-cols-1 sm:grid-cols-2 md:flex md:items-center gap-2 md:gap-5 w-full px-0.5 md:px-0">
        <DatePickerInput
          value={fromDate}
          onChange={setFromDate}
          wrapperClassName="!w-full md:!max-w-[255px] block"
        />

        <DatePickerInput
          value={toDate}
          onChange={setToDate}
          wrapperClassName="!w-full md:!max-w-[255px] block"
        />

        <div className="flex gap-1.5">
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

      {/* Entries row */}
      <div className="bg-white dark:bg-darkPanelBg py-2 flex items-center gap-1 md:gap-2">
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
      <div className="overflow-x-auto ">
        <table className="w-full text-[12px] border-collapse max-md:min-w-[900px]">
          <thead>
            <tr
              style={{ background: 'linear-gradient(#fec733, #fbac40)' }}
              className="text-black dark:text-white"
            >
              {[
                'Game Name',
                'Game Round ID',
                'Transaction ID',
                'Bet ID',
                'Bet Amount',
                'P/L',
                'Bet Outcome',
                'Date/Time',
              ].map((col) => (
                <th
                  key={col}
                  className="text-left p-[6px] leading-3 border border-[#e09518] font-medium whitespace-nowrap"
                >
                  {col}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="text-black dark:text-white">
            {isLoading || isFetching ? (
              Array.from({ length: limit }).map((_, i) => (
                <tr key={i} className="bg-white dark:bg-transparent">
                  {Array.from({ length: 8 }).map((__, j) => (
                    <td key={j} className="px-3 py-1.5 border border-gray-200">
                      <div className="h-4 bg-gray-200 animate-pulse rounded w-3/4" />
                    </td>
                  ))}
                </tr>
              ))
            ) : rounds.length === 0 ? (
              <tr>
                <td colSpan={8} className="text-center py-1 font-medium text-black dark:text-white">
                  No bets found
                </td>
              </tr>
            ) : (
              rounds.map((round, i) => {
                const pl = Number(round?.totalWins ?? 0) - Number(round?.totalBets ?? 0);
                const status = round?.status ?? '';

                return (
                  <tr key={round.id ?? i} className="bg-white dark:bg-transparent">
                    <td
                      title={round.gameName}
                      className="p-[6px] leading-3 border border-gray-200 font-medium truncate max-w-[140px]"
                    >
                      {round.gameName ?? '-'}
                    </td>
                    <td className="p-[6px] leading-3 border border-gray-200 font-medium whitespace-nowrap">
                      {round.gameId ?? '-'}
                    </td>
                    <td className="p-[6px] leading-3 border border-gray-200 font-medium">
                      <div title={round.txnId} className="flex items-center gap-x-2 max-w-[150px]">
                        <span className="truncate">{round.txnId ?? '-'}</span>
                        {round.txnId != null && (
                          <button
                            onClick={async () => {
                              const success = await copy(round.txnId);
                              if (success) {
                                showToastMessage('success', 'Copied to clipboard!');
                              }
                            }}
                            className="hover:opacity-70 hover:scale-110 transition-all duration-150"
                          >
                            <Icons.copy />
                          </button>
                        )}
                      </div>
                    </td>
                    <td className="p-[6px] leading-3 border border-gray-200 font-medium whitespace-nowrap">
                      {round.id ?? '-'}
                    </td>
                    <td className="p-[6px] leading-3 border border-gray-200 text-right font-medium">
                      {round.totalBets != null ? Number(round.totalBets).toFixed(2) : '-'}
                    </td>
                    <td
                      className={`p-[6px] leading-3 border border-gray-200 text-right font-medium ${
                        pl > 0
                          ? 'text-green-600'
                          : pl < 0
                            ? 'text-red-500'
                            : 'text-black dark:text-white'
                      }`}
                    >
                      {pl !== 0 ? pl.toFixed(2) : '-'}
                    </td>
                    <td className="p-[6px] leading-3 border border-gray-200 font-medium">
                      <div
                        className={`inline-block max-w-[80px] text-center truncate px-2 py-1 rounded text-white uppercase ${statusBadgeClass(
                          status
                        )}`}
                      >
                        {status || '-'}
                      </div>
                    </td>
                    <td className="p-[6px] leading-3 border border-gray-200 whitespace-nowrap font-medium">
                      {round.createdAt
                        ? dayjs(round.createdAt).format('DD MMM YYYY, hh:mm A')
                        : '-'}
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

export default CasinoBetHistory;
