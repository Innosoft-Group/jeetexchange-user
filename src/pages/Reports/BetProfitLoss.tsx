import React, { useState } from 'react';
import dayjs from 'dayjs';
import { useGetProfitLossQuery } from '@/store/api/betReportApi';
import Partners from '@/components/common/Partners';
import DatePickerInput from '@/components/common/DatePickerInput';
import PageHeading from '@/components/common/PageHeading';
import Pagination from '@/components/common/Pagination';
import PageSizeSelector from '@/components/common/PageSizeSelector';

const sportOptions = [
  { label: 'Cricket', value: 'Cricket' },
  // { label: 'Football', value: 'Soccer' },
  // { label: 'Tennis', value: 'Tennis' },
  // { label: 'Greyhound', value: 'Greyhound' },
  // { label: 'Horse Racing', value: 'HorseRacing' },
  // { label: 'Casino', value: 'Casino' },
];
// const entriesOptions = [10, 25, 50, 100];

function BetProfitLoss() {
  const [fromDate, setFromDate] = useState(dayjs().subtract(2, 'day').format('DD/MM/YYYY HH:mm'));
  const [toDate, setToDate] = useState(dayjs().format('DD/MM/YYYY HH:mm'));
  const [appliedFrom, setAppliedFrom] = useState(
    dayjs().subtract(2, 'day').startOf('day').toISOString()
  );
  const [appliedTo, setAppliedTo] = useState(dayjs().endOf('day').toISOString());
  const [sport, setSport] = useState('Cricket');
  const [appliedSport, setAppliedSport] = useState('Cricket');
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(25);
  // const [searchTerm, setSearchTerm] = useState('');
  // const navigate = useNavigate();

  const { data, isLoading, isFetching } = useGetProfitLossQuery({
    page,
    limit,
    ...(appliedSport && { sport: appliedSport }),
    fromDate: appliedFrom,
    toDate: appliedTo,
    // search: searchTerm,
  });

  // Dedicated lightweight call (limit: 1) just for the all-sports P&L total,
  // so it loads fast and isn't tied to the table's own page/limit or sport filter.
  const { data: totalsData } = useGetProfitLossQuery({
    page: 1,
    limit: 1,
    fromDate: appliedFrom,
    sport: 'Cricket',
    toDate: appliedTo,
  });

  const bets = data?.bets ?? [];
  const totalPL = Number(totalsData?.totalProfitLossAllSports ?? 0);
  const filteredPL = Number(data?.filteredProfitLoss ?? 0);
  const totalItems = data?.pagination?.totalItems ?? 0;
  const isCasino = appliedSport === 'Casino';
  const casinoColumns = [
    'Sport/Game',
    'Event Name',
    'Market',
    'Result',
    'Gamename',
    'P/L',
    'Started Date',
  ];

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
    setAppliedSport(sport);
    setPage(1);
  };

  const handleReset = () => {
    const defaultFrom = dayjs().subtract(2, 'day');
    const defaultTo = dayjs();
    setFromDate(defaultFrom.format('DD/MM/YYYY HH:mm'));
    setToDate(defaultTo.format('DD/MM/YYYY HH:mm'));
    setAppliedFrom(defaultFrom.startOf('day').toISOString());
    setAppliedTo(defaultTo.endOf('day').toISOString());
    setSport('Cricket');
    setAppliedSport('Cricket');
    setPage(1);
  };

  // const debouncedSearch = useRef(
  //   debounce((val: string) => {
  //     setSearchTerm(val);
  //     setPage(1);
  //   }, 500)
  // ).current;

  return (
    <div className="mt-1  md:mx-2 mb-[15px] md:mb-6 font-sans text-sm text-black dark:bg-darkPanelBg bg-white  pb-10  shadow-sm rounded-b-[6px]">
      <PageHeading title="Profit Loss" className="text-black dark:text-white" />
      {/* Filter row */}
      <div className="bg-white dark:bg-darkPanelBg py-2 grid grid-cols-1 sm:grid-cols-2 md:flex md:flex-wrap md:items-center gap-2 md:gap-4 w-full px-0.5 md:px-0">
        {/* Sport */}
        <select
          value={sport}
          onChange={(e) => setSport(e.target.value)}
          className="border border-[#fec733] rounded px-2 py-1 text-sm bg-white w-full md:max-w-[255px] lg:min-w-[140px] h-fit dark:border-white dark:bg-transparent dark:text-white "
        >
          {sportOptions.map((o) => (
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

        {/* Go + Reset */}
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

        {/* P&L total */}
        <div className="border border-[#fec733] dark:border-[#808080] rounded px-3 h-[30px] text-sm flex gap-x-2 items-center bg-white dark:bg-transparent">
          <p className="text-black dark:text-white text-xs font-medium">P&amp;L</p>
          <p
            className={`text-xs font-semibold ${totalPL >= 0 ? 'text-[#64b000]' : 'text-red-500'}`}
          >
            {totalPL.toFixed(2)}
          </p>
        </div>
      </div>
      {/* Search – commented out; not shown in current design */}
      {/* <div className="bg-white py-2 flex items-center gap-2">
        <input
          type="text"
          placeholder="Search event"
          onChange={(e) => debouncedSearch(e.target.value)}
          className="border border-[#fec733] rounded px-2 py-1 text-sm w-40"
        />
      </div> */}
      {/* Table */}
      <div className="flex items-center justify-end pb-2">
        <PageSizeSelector
          pageSize={limit}
          pageSizeOptions={[25, 50, 100]}
          onPageSizeChange={(size) => {
            setLimit(size);
            setPage(1);
          }}
        />
      </div>
      <div className="overflow-x-auto border border-t-0 border-gray-300">
        <table className="w-full text-[12px] border-collapse max-md:min-w-[600px]">
          <thead>
            <tr
              style={{ background: 'linear-gradient(#fec733, #fbac40)' }}
              className="text-black dark:text-white"
            >
              {isCasino ? (
                casinoColumns.map((col) => (
                  <th
                    key={col}
                    className={`px-3 py-1 border border-[#e09518] font-medium whitespace-nowrap ${
                      col === 'P/L' ? 'text-right' : 'text-left'
                    }`}
                  >
                    {col}
                  </th>
                ))
              ) : (
                <>
                  <th className="text-left px-3 py-1 border border-[#e09518] font-medium min-w-[140px]">
                    Sport
                  </th>
                  <th className="text-left px-3 py-1 border border-[#e09518] font-medium">
                    Market Name
                  </th>
                  <th className="text-right px-3 py-1 border border-[#e09518] font-medium lg:min-w-[400px]">
                    Amount
                  </th>
                </>
              )}
            </tr>
          </thead>
          <tbody className="text-black dark:text-white">
            {isLoading || isFetching ? (
              Array.from({ length: 8 }).map((_, i) => (
                <tr
                  key={i}
                  className={
                    i % 2 === 0 ? 'bg-white dark:bg-transparent' : 'bg-white dark:bg-transparent'
                  }
                >
                  {Array.from({ length: isCasino ? 7 : 3 }).map((__, j) => (
                    <td key={j} className="px-3 py-1.5 border border-gray-200">
                      <div className="h-4 bg-gray-200 animate-pulse rounded w-3/4" />
                    </td>
                  ))}
                </tr>
              ))
            ) : (bets as any[]).length === 0 ? (
              <tr>
                <td
                  colSpan={isCasino ? 7 : 3}
                  className="text-center py-1 font-medium text-black dark:text-white"
                >
                  No Profit &amp; Loss Found
                </td>
              </tr>
            ) : isCasino ? (
              <>
                {(bets as any[]).map((bet, i) => {
                  const pl = Number(bet?.totalWins ?? 0) - Number(bet?.totalBets ?? 0);
                  return (
                    <tr key={bet?.id ?? i} className="bg-white dark:bg-darkPanelBg">
                      <td className="px-3 py-1 border border-gray-200 whitespace-nowrap font-medium">
                        Casino
                      </td>
                      <td className="px-3 py-1 border border-gray-200 font-medium">-</td>
                      <td className="px-3 py-1 border border-gray-200 font-medium">-</td>
                      <td className="px-3 py-1 border border-gray-200 font-medium">
                        {bet?.status ?? '-'}
                      </td>
                      <td className="px-3 py-1 border border-gray-200 font-medium w-full">
                        {bet?.gameName ?? '-'}
                      </td>
                      <td
                        className={`px-3 py-1 border border-gray-200 text-right font-medium ${
                          pl > 0 ? 'text-green-600' : pl < 0 ? 'text-red-500' : ''
                        }`}
                      >
                        {pl !== 0 ? pl.toFixed(2) : '-'}
                      </td>
                      <td className="px-3 py-1 border border-gray-200 whitespace-nowrap font-medium">
                        {bet?.createdAt ? dayjs(bet.createdAt).format('DD MMM YYYY, hh:mm a') : '-'}
                      </td>
                    </tr>
                  );
                })}
                {/* Total row */}
                <tr className="bg-white dark:bg-darkPanelBg font-semibold">
                  <td colSpan={5} className="px-3 py-1 border border-gray-200 font-medium">
                    Total
                  </td>
                  <td
                    className={`px-3 py-1 border border-gray-200 text-right font-medium ${
                      filteredPL >= 0 ? 'text-green-600' : 'text-red-500'
                    }`}
                  >
                    {filteredPL.toFixed(2)}
                  </td>
                  <td className="px-3 py-1 border border-gray-200" />
                </tr>
              </>
            ) : (
              <>
                {(bets as any[]).map((bet, i) => {
                  const payout = Number(bet?.payout ?? bet?.pl ?? bet?.amount ?? 0);
                  return (
                    <tr
                      key={bet?.id ?? i}
                      className={
                        i % 2 === 0
                          ? 'bg-white dark:bg-darkPanelBg'
                          : 'bg-white dark:bg-darkPanelBg'
                      }
                    >
                      <td className="px-3 py-1 border border-gray-200 whitespace-nowrap font-medium min-w-[140px]">
                        {bet?.sport ?? bet?.sportName ?? '-'}
                      </td>
                      <td className="px-3 py-1 border border-gray-200 font-medium w-full">
                        {bet?.marketName ?? '-'}
                      </td>
                      <td
                        className={`px-3 py-1 border border-gray-200 text-right font-medium lg:min-w-[400px]
                          ${payout >= 0 ? 'text-black dark:text-white' : 'text-black dark:text-white'}
                          `}
                      >
                        {payout !== 0 ? payout.toFixed(2) : '-'}
                      </td>
                    </tr>
                  );
                })}
                {/* Total row */}
                <tr className="bg-white dark:bg-darkPanelBg font-semibold">
                  <td className="px-3 py-1 border border-gray-200 font-medium">Total</td>
                  <td className="px-3 py-1 border border-gray-200" />
                  <td
                    className={`px-3 py-1 border border-gray-200 text-right font-medium lg:min-w-[400px] ${
                      filteredPL >= 0 ? 'text-green-600' : 'text-red-500'
                    }`}
                  >
                    {filteredPL.toFixed(2)}
                  </td>
                </tr>
              </>
            )}
          </tbody>
        </table>
      </div>

      {/* Doing this because the reference website dont have pagination in this table */}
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

export default BetProfitLoss;
