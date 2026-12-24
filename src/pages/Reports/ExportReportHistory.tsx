import React, { useRef, useState } from 'react';
import dayjs from 'dayjs';
import { FaFileCsv, FaFilePdf, FaFileExcel, FaDownload } from 'react-icons/fa';
import { useGetExportReportsQuery } from '@/store/api/exportReportApi';
import { debounce } from '@/utils';
import DatePickerInput from '@/components/common/DatePickerInput';
import PageHeading from '@/components/common/PageHeading';
import Pagination from '@/components/common/Pagination';

const typeOptions = [
  { label: 'All', value: 'ALL' },
  { label: 'Csv', value: 'Csv' },
  { label: 'Pdf', value: 'Pdf' },
];

const statusOptions = [
  { label: 'All', value: 'ALL' },
  { label: 'Pending', value: 'Pending' },
  { label: 'Completed', value: 'Completed' },
  { label: 'Failed', value: 'Failed' },
];

const fileTypeIcon: Record<string, React.ReactNode> = {
  csv: <FaFileCsv className="text-[#2CA01C]" size={18} />,
  pdf: <FaFilePdf className="text-[#E02424]" size={18} />,
  excel: <FaFileExcel className="text-[#1D6F42]" size={18} />,
};

const statusBadgeClass: Record<string, string> = {
  completed: ' text-white',
  pending: 'bg-yellow-100 text-yellow-700',
  failed: 'bg-red-100 text-red-700',
};

function ExportReportHistory() {
  const [format, setFormat] = useState('ALL');
  const [status, setStatus] = useState('ALL');
  const [fromDate, setFromDate] = useState(dayjs().subtract(7, 'day').format('DD/MM/YYYY HH:mm'));
  const [toDate, setToDate] = useState(dayjs().format('DD/MM/YYYY HH:mm'));
  const [appliedFrom, setAppliedFrom] = useState(
    dayjs().subtract(7, 'day').startOf('day').toISOString()
  );
  const [appliedTo, setAppliedTo] = useState(dayjs().endOf('day').toISOString());
  const [searchTerm, setSearchTerm] = useState('');
  const [limit, setLimit] = useState(10);
  const [page, setPage] = useState(1);

  const { data, isLoading, isFetching } = useGetExportReportsQuery({
    page,
    limit,
    format: format !== 'ALL' ? format : undefined,
    status: status !== 'ALL' ? status : undefined,
    fromDate: appliedFrom,
    toDate: appliedTo,
    search: searchTerm,
  });

  const reports = data?.data ?? [];
  const totalItems = data?.pagination?.totalItems ?? 0;

  const handleGo = () => {
    const parsed = (str: string) => {
      const [datePart = '', timePart = '00:00'] = str.split(' ');
      const [dd, mm, yyyy] = datePart.split('/');
      return dayjs(`${yyyy}-${mm}-${dd}T${timePart}`);
    };
    setAppliedFrom(parsed(fromDate).toISOString());
    setAppliedTo(parsed(toDate).toISOString());
    setPage(1);
  };

  const handleReset = () => {
    const defaultFrom = dayjs().subtract(7, 'day');
    const defaultTo = dayjs();
    setFromDate(defaultFrom.format('DD/MM/YYYY HH:mm'));
    setToDate(defaultTo.format('DD/MM/YYYY HH:mm'));
    setAppliedFrom(defaultFrom.startOf('day').toISOString());
    setAppliedTo(defaultTo.endOf('day').toISOString());
    setFormat('ALL');
    setStatus('ALL');
    setSearchTerm('');
    setPage(1);
  };

  const debouncedSearch = useRef(
    debounce((val: string) => {
      setSearchTerm(val);
      setPage(1);
    }, 500)
  ).current;

  return (
    <div className="mt-1  md:mx-2 mb-[15px] md:mb-6 font-sans text-sm text-black dark:bg-darkPanelBg bg-white pb-10 shadow-sm rounded-b-[6px]">
      <PageHeading title="Export Reports" className="text-black dark:text-white" />

      {/* Filter row */}
      <div className="bg-white dark:bg-darkPanelBg py-2 grid grid-cols-1 sm:grid-cols-2 md:flex md:items-center gap-2 md:gap-5 w-full px-0.5 md:px-0">
        <input
          type="text"
          placeholder="Search by Report Name..."
          onChange={(e) => debouncedSearch(e.target.value)}
          className="border border-[#fec733] dark:border-white dark:text-white dark:bg-darkPanelBg rounded px-2 py-1 text-[12px] w-full md:max-w-[255px] h-[30px]"
        />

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

        <select
          value={format}
          onChange={(e) => setFormat(e.target.value)}
          className="border border-[#fec733] rounded px-2 py-1 text-[12px] bg-white w-full md:max-w-[150px] h-[30px] dark:border-white dark:bg-transparent dark:text-white"
        >
          {typeOptions.map((o) => (
            <option className="dark:text-black" key={o.value} value={o.value}>
              {o.label}
            </option>
          ))}
        </select>

        <select
          value={status}
          onChange={(e) => setStatus(e.target.value)}
          className="border border-[#fec733] rounded px-2 py-1 text-[12px] bg-white w-full md:max-w-[150px] h-[30px] dark:border-white dark:bg-transparent dark:text-white"
        >
          {statusOptions.map((o) => (
            <option className="dark:text-black" key={o.value} value={o.value}>
              {o.label}
            </option>
          ))}
        </select>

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

      {/* Table */}
      <div className="overflow-x-auto border border-t-0 border-gray-300">
        <table className="w-full text-[12px] border-collapse max-md:min-w-[700px]">
          <thead>
            <tr
              style={{ background: 'linear-gradient(#fec733, #fbac40)' }}
              className="text-black dark:text-white"
            >
              {['S. No', 'Report Name', 'Date & Time', 'File Type', 'Status', 'Action'].map(
                (col) => (
                  <th
                    key={col}
                    className="text-left p-[6px] leading-3 border border-[#e09518] font-medium whitespace-nowrap"
                  >
                    {col}
                  </th>
                )
              )}
            </tr>
          </thead>
          <tbody className="text-black dark:text-white">
            {isLoading || isFetching ? (
              Array.from({ length: limit }).map((_, i) => (
                <tr key={i} className="bg-white dark:bg-transparent">
                  {Array.from({ length: 6 }).map((__, j) => (
                    <td key={j} className="p-[6px] leading-[14px] border border-gray-200">
                      <div className="h-4 bg-gray-200 animate-pulse rounded w-3/4" />
                    </td>
                  ))}
                </tr>
              ))
            ) : reports.length === 0 ? (
              <tr>
                <td colSpan={6} className="text-center py-6 text-gray-500 dark:text-white">
                  No reports found
                </td>
              </tr>
            ) : (
              reports.map((report, i) => {
                const formatKey = (report.format ?? '').toLowerCase();
                const statusKey = (report.status ?? '').toLowerCase();

                return (
                  <tr
                    key={report.id}
                    className={
                      i % 2 === 0 ? 'bg-white dark:bg-darkPanelBg' : 'bg-white dark:bg-darkPanelBg'
                    }
                  >
                    <td className="p-[6px] leading-[14px] border border-gray-200 font-medium">
                      {(page - 1) * limit + i + 1}
                    </td>
                    <td className="p-[6px] leading-[14px] border border-gray-200 font-medium w-full">
                      {report.name}
                    </td>
                    <td className="p-[6px] leading-[14px] border border-gray-200 whitespace-nowrap font-medium">
                      {report.createdAt ? dayjs(report.createdAt).format('D/M/YYYY, h:mm A') : '-'}
                    </td>
                    <td className="p-[6px] leading-[14px] border border-gray-200 font-medium">
                      <span className="flex items-center justify-center">
                        {fileTypeIcon[formatKey] ?? report.format}
                      </span>
                    </td>
                    <td className="p-[6px] leading-[14px] border border-gray-200 font-medium">
                      <span className="px-2 py-1 rounded text-xs font-semibold bg-gray-100 text-gray-700 ">
                        {report.status}
                      </span>
                    </td>
                    <td className="p-[6px] leading-[14px] border border-gray-200 font-medium">
                      {report.status === 'Completed' && report.attachment ? (
                        <a
                          href={report.attachment}
                          target="_blank"
                          rel="noreferrer"
                          title="Download"
                          className="inline-flex items-center justify-center text-green-600 hover:opacity-70 hover:scale-110 transition-all duration-150"
                        >
                          <FaDownload size={14} />
                        </a>
                      ) : (
                        '-'
                      )}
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

export default ExportReportHistory;
