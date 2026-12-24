import React, { useRef, useState } from 'react';
import dayjs from 'dayjs';
import {
  useGetMyTransactionsQuery,
  useLazyExportGameTransactionsQuery,
} from '@/store/api/transactionApi';
import { debounce } from '@/utils';
import { FiExternalLink } from 'react-icons/fi';
import DatePickerInput from '@/components/common/DatePickerInput';
import PageHeading from '@/components/common/PageHeading';
import Pagination from '@/components/common/Pagination';
import PageSizeSelector from '@/components/common/PageSizeSelector';
import { Icons } from '@/utils/Icons';
import { useClipboard } from '@/hooks';
import { showToastMessage } from '@/helpers';

const contextOptions = [
  { label: 'ALL', value: 'ALL' },
  { label: 'Won', value: 'Won' },
  { label: 'Lost', value: 'Lost' },
  { label: 'Bonus', value: 'Bonus' },
  { label: 'Rollback', value: 'Rollback' },
  { label: 'Deposit', value: 'Deposit' },
  { label: 'Withdrawal', value: 'Withdrawal' },
  { label: 'Casino Bet', value: 'CasinoBet' },
  { label: 'Casino Win', value: 'CasinoWin' },
  { label: 'Casino Bet Refund', value: 'CasinoBetRefund' },
];

function AccountStatement() {
  const { copy } = useClipboard();
  const [context, setContext] = useState('ALL');
  const [fromDate, setFromDate] = useState(dayjs().subtract(25, 'day').format('DD/MM/YYYY HH:mm'));
  const [toDate, setToDate] = useState(dayjs().format('DD/MM/YYYY HH:mm'));
  const [appliedFrom, setAppliedFrom] = useState(
    dayjs().subtract(25, 'day').startOf('day').toISOString()
  );
  const [appliedTo, setAppliedTo] = useState(dayjs().endOf('day').toISOString());
  const [searchTerm, setSearchTerm] = useState('');
  const [limit, setLimit] = useState(25);
  const [page, setPage] = useState(1);

  const { data, isLoading, isFetching } = useGetMyTransactionsQuery({
    page,
    limit,
    context: context !== 'ALL' ? context : undefined,
    fromDate: appliedFrom,
    toDate: appliedTo,
    search: searchTerm,
  });

  const [triggerExport, { isFetching: isExporting }] = useLazyExportGameTransactionsQuery();

  const transactions = data?.data ?? [];
  const totalItems = data?.pagination?.totalItems ?? 0;
  const closingBalance =
    transactions.length > 0 ? Number(transactions[0]?.availableBalance ?? 0).toFixed(2) : '0.00';
  const openingBalance =
    transactions.length > 0
      ? Number(transactions[transactions.length - 1]?.availableBalance ?? 0).toFixed(2)
      : '0.00';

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
    setContext('ALL');
    setSearchTerm('');
    setPage(1);
  };

  const debouncedSearch = useRef(
    debounce((val: string) => {
      setSearchTerm(val);
      setPage(1);
    }, 500)
  ).current;

  const handleExport = async (exportFormat: 'Csv' | 'Pdf') => {
    try {
      await triggerExport({
        context: context !== 'ALL' ? context : undefined,
        fromDate: appliedFrom,
        toDate: appliedTo,
        search: searchTerm,
        exportFormat,
        fileName: `account-statement-${dayjs().format('YYYYMMDD-HHmmss')}`,
      }).unwrap();

      showToastMessage('success', 'Export started. Track its progress in Export Report History.');
    } catch {
      showToastMessage('error', 'Failed to export transactions');
    }
  };

  return (
    <div className="mt-1  md:mx-2 mb-[15px] md:mb-6 font-sans text-sm text-black dark:bg-darkPanelBg bg-white  pb-10  shadow-sm rounded-b-[6px]">
      <PageHeading title="Account Statement" className="text-black dark:text-white" />

      {/* Filter row */}
      <div className=" bg-white dark:bg-darkPanelBg py-2 flex flex-wrap xl:flex-nowrap gap-6">
        {/* Context dropdown */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:flex md:flex-1 gap-2 md:gap-6 w-full md:w-fit px-0.5 md:px-0">
          <select
            value={context}
            onChange={(e) => setContext(e.target.value)}
            className="border border-[#fec733] rounded px-2 py-1 text-sm bg-white w-full md:max-w-[255px] lg:min-w-[140px] h-fit dark:border-white dark:bg-transparent dark:text-white "
          >
            {contextOptions.map((o) => (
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

        {/* Closing / Opening balance */}
        <div className="dark:text-white border border-black dark:border-white text-sm w-full max-w-[393px]">
          <div className="flex">
            <span className="border-b border-r border-black dark:border-white px-3 py-0.5 w-3/4 text-[12px]">
              Closing Balance
            </span>
            <span className="border-b border-black dark:border-white px-3 py-0.5 flex-1 text-right text-[12px]">
              {isLoading ? '...' : closingBalance}
            </span>
          </div>
          <div className="flex">
            <span className="border-r border-black dark:border-white px-3 py-0.5 w-3/4 text-[12px]">
              Opening Balance
            </span>
            <span className="px-3 py-0.5 flex-1 text-right text-[12px]">
              {isLoading ? '...' : openingBalance}
            </span>
          </div>
        </div>
      </div>

      {/* Search + export + entries row */}
      <div className=" bg-white dark:bg-darkPanelBg  py-2 flex items-center gap-1 md:gap-2">
        {/* Search */}
        <input
          type="text"
          placeholder="Search"
          onChange={(e) => debouncedSearch(e.target.value)}
          className="border  border-[#fec733] rounded px-2 py-1 text-sm w-40"
        />

        {/* CSV icon */}
        <button
          title="Export CSV"
          className="hover:opacity-80 disabled:opacity-50 disabled:cursor-not-allowed"
          onClick={() => handleExport('Csv')}
          disabled={isExporting}
        >
          <img src="/images/csv-icon.svg" alt="CSV" className="w-6 h-6 md:w-7 md:h-7" />
        </button>

        {/* PDF icon */}
        <button
          title="Export PDF"
          className="hover:opacity-80 disabled:opacity-50 disabled:cursor-not-allowed"
          onClick={() => handleExport('Pdf')}
          disabled={isExporting}
        >
          <img src="/images/pdf-icon.svg" alt="PDF" className="w-6 h-6 md:w-7 md:h-7" />
        </button>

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
                Credit
              </th>
              <th className="text-left p-[6px] leading-[14px] border border-[#e09518] font-medium">
                Debit
              </th>
              <th className="text-left p-[6px] leading-[14px] border border-[#e09518] font-medium">
                Balance
              </th>
              <th className="text-left p-[6px] leading-[14px] border border-[#e09518] font-medium">
                Description
              </th>
            </tr>
          </thead>
          <tbody className="text-black dark:text-white">
            {isLoading || isFetching ? (
              Array.from({ length: limit }).map((_, i) => (
                <tr
                  key={i}
                  className={
                    i % 2 === 0 ? 'bg-white dark:bg-transparent' : 'bg-white dark:bg-transparent'
                  }
                >
                  {Array.from({ length: 5 }).map((__, j) => (
                    <td key={j} className="p-[6px] leading-[14px] border border-gray-200">
                      <div className="h-4 bg-gray-200 animate-pulse rounded w-3/4" />
                    </td>
                  ))}
                </tr>
              ))
            ) : transactions.length === 0 ? (
              <tr>
                <td colSpan={5} className="text-center py-6 text-gray-500 dark:text-white">
                  No data available
                </td>
              </tr>
            ) : (
              <>
                {/* Closing balance pinned row */}
                <tr className="bg-white dark:bg-darkPanelBg dark:text-white">
                  <td className="p-[6px] leading-[14px] border border-gray-200" />
                  <td className="p-[6px] leading-[14px] border border-gray-200 text-right lg:min-w-[140px]" />
                  <td className="p-[6px] leading-[14px] border border-gray-200 text-right lg:min-w-[140px]" />
                  <td className="p-[6px] leading-[14px] border border-gray-200 text-right font-medium lg:min-w-[140px]">
                    {closingBalance}
                  </td>
                  <td className="p-[6px] leading-[14px] border border-gray-200 font-medium">
                    Closing Balance
                  </td>
                </tr>

                {transactions.map((tx, i) => {
                  const isCredit = tx.type?.toLowerCase() === 'credit';
                  const isDebit = tx.type?.toLowerCase() === 'debit';
                  const amount = Number(tx.amount ?? 0).toFixed(2);
                  const balance = Number(tx.availableBalance ?? 0).toFixed(2);
                  const date = tx.timestamp
                    ? dayjs(tx.timestamp).format('D/M/YYYY, h:mm:ss a')
                    : '-';
                  const desc = tx.narration ?? tx.context ?? '-';

                  return (
                    <tr
                      key={tx.id}
                      className={
                        i % 2 === 0
                          ? 'bg-white dark:bg-darkPanelBg'
                          : 'bg-white dark:bg-darkPanelBg'
                      }
                    >
                      <td className="p-[6px] leading-[14px] border border-gray-200 whitespace-nowrap font-medium">
                        {date}
                      </td>
                      <td className="p-[6px] leading-[14px] border border-gray-200 text-right font-medium lg:min-w-[140px]">
                        {isCredit ? amount : '-'}
                      </td>
                      <td className="p-[6px] leading-[14px] border border-gray-200 text-right font-medium lg:min-w-[140px]">
                        {isDebit ? amount : '-'}
                      </td>
                      <td className="p-[6px] leading-[14px] border border-gray-200 text-right font-medium lg:min-w-[140px]">
                        {balance}
                      </td>
                      <td className="p-[6px] leading-[14px] border border-gray-200 font-medium w-full">
                        <span className="flex items-center gap-1 text-[#05a30b] dark:text-[#2eff36]">
                          {desc}
                          {desc !== '-' && (
                            <Icons.copy
                              className="inline shrink-0 cursor-pointer hover:opacity-70 hover:scale-110 transition-all duration-150 text-black dark:text-white"
                              size={12}
                              onClick={async () => {
                                const success = await copy(desc);
                                if (success) {
                                  showToastMessage('success', 'Copied to clipboard!');
                                }
                              }}
                            />
                          )}
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </>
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

export default AccountStatement;
