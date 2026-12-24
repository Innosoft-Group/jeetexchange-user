import React, { useRef, useState } from 'react';
import dayjs from 'dayjs';
import { InstallmentRows } from './components/InstallmentDropdown';
import ReasonModal from './components/ReasonModal';
import DatePickerInput from '@/components/common/DatePickerInput';
import PageHeading from '@/components/common/PageHeading';
import Pagination from '@/components/common/Pagination';
import PageSizeSelector from '@/components/common/PageSizeSelector';
import { debounce } from '@/utils';
import { useAppSelector } from '@/hooks';
import { useGetBonusApplicantsQuery } from '@/store/api/bonusApi';
import { BonusApplicantItem, BonusCategory } from '@/types/bonus';

const categoryOptions = [
  { label: 'ALL', value: 'ALL' },
  { label: 'JOINING', value: 'JoiningBonus' },
  { label: 'DEPOSIT', value: 'DepositBonus' },
  { label: 'REFERRAL', value: 'ReferralBonus' },
];

const getStatusColor = (status: string) => {
  switch (status) {
    case 'CLAIMED':
      return 'text-[#2E70E8] dark:text-white';
    case 'ACTIVE':
      return 'text-green-500';
    case 'PENDING':
      return 'text-yellow-500';
    case 'EXPIRED':
      return 'text-red-500';
    case 'REJECTED':
      return 'text-red-600';
    case 'APPROVED':
      return 'text-green-600';
    case 'COMPLETED':
      return 'text-emerald-500';
    default:
      return 'text-gray-500';
  }
};

function BonusStatement() {
  const user = useAppSelector((state) => state.user.profile);

  const [category, setCategory] = useState('ALL');
  const [fromDate, setFromDate] = useState(dayjs().subtract(25, 'day').format('DD/MM/YYYY HH:mm'));
  const [toDate, setToDate] = useState(dayjs().format('DD/MM/YYYY HH:mm'));
  const [appliedFrom, setAppliedFrom] = useState(
    dayjs().subtract(25, 'day').startOf('day').toISOString()
  );
  const [appliedTo, setAppliedTo] = useState(dayjs().endOf('day').toISOString());
  const [searchTerm, setSearchTerm] = useState('');
  const [limit, setLimit] = useState(25);
  const [page, setPage] = useState(1);

  const [openInstallmentId, setOpenInstallmentId] = useState<number | null>(null);
  const [isReasonModal, setIsReasonModal] = useState(false);
  const [reason, setReason] = useState('');

  const { data, isLoading, isFetching } = useGetBonusApplicantsQuery(
    {
      page,
      limit,
      search: searchTerm || undefined,
      userId: Number(user?.id),
      category: category !== 'ALL' ? (category as BonusCategory) : undefined,
      fromDate: appliedFrom,
      toDate: appliedTo,
    },
    { skip: !user?.id }
  );

  const bonusApplicants = data?.bonusApplicants ?? [];
  const totalItems = data?.pagination?.totalItems ?? 0;

  const toggleInstallments = (id: number) => {
    setOpenInstallmentId(openInstallmentId === id ? null : id);
  };

  const handleStatusClick = (status: string, rejectReason?: string) => {
    if (status === 'REJECTED') {
      setReason(rejectReason || 'No reason provided');
      setIsReasonModal(true);
    }
  };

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
    setCategory('ALL');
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
    <div className="mt-1  md:mx-2 mb-[15px] md:mb-6 font-sans text-sm text-black dark:bg-darkPanelBg bg-white  pb-10  shadow-sm rounded-b-[6px]">
      <PageHeading title="Bonus Statement" className="text-black dark:text-white" />

      {/* Filter row */}
      <div className=" bg-white dark:bg-darkPanelBg py-2 flex flex-wrap xl:flex-nowrap gap-6">
        {/* Category dropdown */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:flex md:flex-1 gap-2 md:gap-6 w-full md:w-fit px-0.5 md:px-0">
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="border border-[#fec733] rounded px-2 py-1 text-sm bg-white w-full md:max-w-[255px] lg:min-w-[140px] h-fit dark:border-white dark:bg-transparent dark:text-white "
          >
            {categoryOptions.map((o) => (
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
      </div>

      {/* Search + entries row */}
      <div className=" bg-white dark:bg-darkPanelBg  py-2 flex items-center gap-1 md:gap-2">
        {/* Search */}
        <input
          type="text"
          placeholder="Search Bonus"
          onChange={(e) => debouncedSearch(e.target.value)}
          className="border  border-[#fec733] rounded px-2 py-1 text-sm w-40"
        />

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
        <table className="w-full text-[12px] border-collapse max-md:min-w-[900px]">
          <thead>
            <tr
              style={{ background: 'linear-gradient(#fec733, #fbac40)' }}
              className="text-black dark:text-white"
            >
              <th className="text-left p-[6px] leading-[14px] border border-[#e09518] font-medium">
                #
              </th>
              <th className="text-left p-[6px] leading-[14px] border border-[#e09518] font-medium">
                Bonus Name
              </th>
              <th className="text-left p-[6px] leading-[14px] border border-[#e09518] font-medium">
                Bonus ID
              </th>
              <th className="text-left p-[6px] leading-[14px] border border-[#e09518] font-medium">
                Category
              </th>
              <th className="text-right p-[6px] leading-[14px] border border-[#e09518] font-medium">
                Awarded Amount
              </th>
              <th className="text-right p-[6px] leading-[14px] border border-[#e09518] font-medium">
                Turnover (Completed / Required)
              </th>
              <th className="text-center p-[6px] leading-[14px] border border-[#e09518] font-medium">
                Installments
              </th>
              <th className="text-left p-[6px] leading-[14px] border border-[#e09518] font-medium">
                Awarded At
              </th>
              <th className="text-left p-[6px] leading-[14px] border border-[#e09518] font-medium">
                Expire At
              </th>
              <th className="text-center p-[6px] leading-[14px] border border-[#e09518] font-medium">
                Status
              </th>
            </tr>
          </thead>
          <tbody className="text-black dark:text-white">
            {isLoading || isFetching ? (
              Array.from({ length: limit }).map((_, i) => (
                <tr key={i} className="bg-white dark:bg-transparent">
                  {Array.from({ length: 10 }).map((__, j) => (
                    <td key={j} className="p-[6px] leading-[14px] border border-gray-200">
                      <div className="h-4 bg-gray-200 animate-pulse rounded w-3/4" />
                    </td>
                  ))}
                </tr>
              ))
            ) : bonusApplicants.length === 0 ? (
              <tr>
                <td colSpan={10} className="text-center py-6 text-gray-500 dark:text-white">
                  No data available
                </td>
              </tr>
            ) : (
              bonusApplicants.map((item: BonusApplicantItem, index: number) => (
                <React.Fragment key={item.id}>
                  <tr className="bg-white dark:bg-darkPanelBg">
                    <td className="p-[6px] leading-[14px] border border-gray-200">
                      {(page - 1) * limit + index + 1}
                    </td>
                    <td className="p-[6px] leading-[14px] border border-gray-200 font-medium">
                      <div className="flex flex-col">
                        <span>{item.bonus.name}</span>
                        <span className="text-gray-400 text-[11px]">
                          {item.awardedAt ? dayjs(item.awardedAt).format('DD/MM/YYYY') : '-'}
                        </span>
                      </div>
                    </td>
                    <td className="p-[6px] leading-[14px] border border-gray-200">
                      {item.bonus.id}
                    </td>
                    <td className="p-[6px] leading-[14px] border border-gray-200">
                      {item.bonus.category}
                    </td>
                    <td className="p-[6px] leading-[14px] border border-gray-200 text-right font-medium">
                      {item.awardedAmount}
                    </td>
                    <td className="p-[6px] leading-[14px] border border-gray-200 text-right">
                      {item.turnoverCompleted} / {item.turnoverRequired}
                    </td>
                    <td className="p-[6px] leading-[14px] border border-gray-200 text-center">
                      {(item?.bonus?.installments ?? 0) > 1 && item.installments ? (
                        <button
                          onClick={() => toggleInstallments(item.id)}
                          className="bg-yellow-600 text-white rounded-md px-3 py-1 text-[11px] font-semibold"
                        >
                          {item.bonus.installments}
                        </button>
                      ) : (
                        <span>{item.bonus.installments}</span>
                      )}
                    </td>
                    <td className="p-[6px] leading-[14px] border border-gray-200 whitespace-nowrap">
                      {item.awardedAt ? dayjs(item.awardedAt).format('D/M/YYYY') : '-'}
                    </td>
                    <td className="p-[6px] leading-[14px] border border-gray-200 whitespace-nowrap">
                      {item.expireAt ? dayjs(item.expireAt).format('D/M/YYYY') : '-'}
                    </td>
                    <td className="p-[6px] leading-[14px] border border-gray-200 text-center font-semibold">
                      <span
                        className={`${getStatusColor(item.status)} ${
                          item.status === 'REJECTED' ? 'cursor-pointer hover:opacity-80' : ''
                        }`}
                        onClick={() => handleStatusClick(item.status, item.rejectReason)}
                      >
                        {item.status}
                      </span>
                    </td>
                  </tr>

                  {item.installments && openInstallmentId === item.id && (
                    <InstallmentRows
                      installments={item.installments}
                      isOpen={openInstallmentId === item.id}
                      turnoverRequired={item.turnoverRequired}
                      setIsReasonModal={setIsReasonModal}
                      setReason={setReason}
                    />
                  )}
                </React.Fragment>
              ))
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

      <ReasonModal
        isOpen={isReasonModal}
        onClose={() => setIsReasonModal(false)}
        message={reason}
      />
    </div>
  );
}

export default BonusStatement;
