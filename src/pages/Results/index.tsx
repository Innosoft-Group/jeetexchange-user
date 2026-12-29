import React, { useState } from 'react';
import dayjs from 'dayjs';
import PageHeading from '@/components/common/PageHeading';
import Pagination from '@/components/common/Pagination';
import { useGetResultsQuery } from '@/store/api/resultsApi';

// const sportOptions = ['Cricket', 'Soccer', 'Tennis', 'Horse', 'Greyhound'];
// const sportOptions = ['Cricket', 'Soccer', 'Tennis'];
const sportOptions = ['Cricket'];

function Results() {
  const [activeDay, setActiveDay] = useState<'today' | 'yesterday'>('today');
  const [sport, setSport] = useState('Cricket');
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(25);

  const { data, isLoading, isFetching } = useGetResultsQuery({
    date: activeDay,
    sport,
  });

  const results = data?.data ?? [];
  const totalItems = results.length;
  const paginatedResults = results.slice((page - 1) * limit, page * limit);

  return (
    <div className="mt-1  md:mx-2 mb-[15px] md:mb-6 font-sans text-sm text-black dark:bg-darkPanelBg bg-white  pb-10  shadow-sm rounded-b-[6px] dark:text-white">
      <PageHeading title="Results" className="text-black dark:text-white" />

      <div className="bg-white dark:bg-darkPanelBg min-h-[400px]">
        {/* Controls row */}
        <div className="flex flex-wrap items-center justify-between gap-2 py-2 px-1">
          <div className="flex gap-1">
            {(['today', 'yesterday'] as const).map((day) => (
              <button
                key={day}
                onClick={() => {
                  setActiveDay(day);
                  setPage(1);
                }}
                className="text-white text-[12px] h-[30px] px-3 sm:px-5 rounded-[5px] leading-[15px]"
                style={{
                  background:
                    activeDay === day
                      ? 'linear-gradient(180deg, #fec733, #253926)'
                      : 'linear-gradient(180deg, #555, #222)',
                  border: '1px solid #fec733',
                }}
              >
                {day === 'today' ? 'Today' : 'Yesterday'}
              </button>
            ))}
          </div>

          <select
            value={sport}
            onChange={(e) => {
              setSport(e.target.value);
              setPage(1);
            }}
            className="border border-gray-300 rounded px-2 py-1 text-[12px] bg-white w-full sm:w-auto sm:min-w-[120px] dark:border-[#808080] dark:bg-transparent dark:text-white"
          >
            {sportOptions.map((s) => (
              <option className="dark:text-black" key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </div>

        {/* Table */}
        <div className="overflow-x-auto border border-gray-300">
          <table className="w-full text-[12px] border-collapse max-md:min-w-[400px]">
            <thead>
              <tr
                style={{ background: 'linear-gradient(#fec733, #fbac40)' }}
                className="text-black dark:text-white"
              >
                <th className="text-left px-2 py-1 border border-[#e09518] font-medium whitespace-nowrap">
                  Date
                </th>
                <th className="text-left px-2 py-1 border border-[#e09518] font-medium w-full">
                  Event Name
                </th>
              </tr>
            </thead>
            <tbody className="text-black dark:text-white">
              {isLoading || isFetching ? (
                Array.from({ length: 5 }).map((_, i) => (
                  <tr
                    key={i}
                    className={
                      i % 2 === 0
                        ? 'bg-white dark:bg-transparent'
                        : 'bg-[#fffbe6] dark:bg-transparent'
                    }
                  >
                    <td className="px-3 py-1.5 border border-gray-200">
                      <div className="h-4 bg-gray-200 animate-pulse rounded w-3/4" />
                    </td>
                    <td className="px-3 py-1.5 border border-gray-200">
                      <div className="h-4 bg-gray-200 animate-pulse rounded w-2/3" />
                    </td>
                  </tr>
                ))
              ) : paginatedResults.length === 0 ? (
                <tr>
                  <td colSpan={2} className="text-center py-8 text-gray-400 dark:text-gray-500">
                    No results available.
                  </td>
                </tr>
              ) : (
                paginatedResults.map((item, i) => {
                  const date =
                    item.createdAt || item.date
                      ? dayjs(item.createdAt || item.date).format('D/M/YYYY, h:mm:ss a')
                      : '-';
                  return (
                    <tr
                      key={item.id ?? i}
                      className={
                        i % 2 === 0
                          ? 'bg-white dark:bg-darkPanelBg'
                          : 'bg-[#fffbe6] dark:bg-darkPanelBg'
                      }
                    >
                      <td className="px-3 py-1.5 border border-gray-200 whitespace-nowrap">
                        {date}
                      </td>
                      <td className="px-3 py-1.5 border border-gray-200 w-full">
                        <span className="text-[#1a9b3c] cursor-pointer hover:underline">
                          {item.eventName || item.marketName || '-'}
                        </span>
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
          onPageChange={setPage}
          onPageSizeChange={(size) => {
            setLimit(size);
            setPage(1);
          }}
          showEntriesInfo
        />
      </div>
    </div>
  );
}

export default Results;
