import { useEffect, useMemo, useState } from 'react';
import dayjs from 'dayjs';
import DataTable, { Column } from '@/components/common/DataTable';

import Pagination from '@/components/common/Pagination';
import PageSizeSelector from '@/components/common/PageSizeSelector';
import { useGetDepositWithdrawQuery } from '@/store/api/accountApi';
import { DepositWithdrawItem } from '@/types/account';
import { Icons } from '@/utils/Icons';
import { useClipboard } from '@/hooks';
import { showToastMessage } from '@/helpers';
import DatePickerInput from '@/components/common/DatePickerInput';
import RemarkModal from '@/components/modals/RemarkModal';

type WithdrawRow = {
  txnId: string;
  requestAt: string;
  updatedAt: string;
  amount: string;
  paymentMethod: string;
  bank: string;
  walletAddress: string;
  status: string;
  remark: string;
  rawRemark: string | null;
};

const formatDateTime = (value?: string | null) => {
  if (!value) return '-';
  return dayjs(value).format('DD/MM/YYYY, hh:mm A');
};

const parseDate = (str: string) => {
  const [datePart = '', timePart = '00:00'] = str.split(' ');
  const [dd, mm, yyyy] = datePart.split('/');
  return dayjs(`${yyyy}-${mm}-${dd}T${timePart}`);
};

const getStatusClass = (status: string) => {
  if (status === 'Approved' || status === 'Confirmed') {
    return 'bg-[#EDF5EB] border-[#C8DAC4] text-[#356D28]';
  }
  if (status === 'Rejected' || status === 'Failed') {
    return 'bg-[#FFF0F0] border-[#FCDFDF] text-[#FF0000]';
  }
  return 'text-[#804100] bg-[#FFEBCC] border-[#FFE0B2]';
};

const WithdrawHistorySection = () => {
  const { copy } = useClipboard();
  const [selectedRow, setSelectedRow] = useState<WithdrawRow | null>(null);
  const [fromDate, setFromDate] = useState(
    dayjs().subtract(6, 'day').startOf('day').format('DD/MM/YYYY HH:mm')
  );
  const [toDate, setToDate] = useState(dayjs().endOf('day').format('DD/MM/YYYY HH:mm'));
  const [currentPage, setCurrentPage] = useState(1);
  const [limit, setLimit] = useState(10);

  useEffect(() => {
    if (parseDate(fromDate).isAfter(parseDate(toDate))) {
      setToDate(fromDate);
    }
  }, [fromDate, toDate]);

  const { data: withdrawHistory, isLoading } = useGetDepositWithdrawQuery({
    type: 'Debit',
    page: currentPage,
    limit,
    fromDate: parseDate(fromDate).toISOString(),
    toDate: parseDate(toDate).toISOString(),
  });

  const rows = useMemo<WithdrawRow[]>(
    () =>
      (withdrawHistory?.data ?? []).map((item: DepositWithdrawItem) => ({
        txnId: item.id,
        requestAt: formatDateTime(item.createdAt),
        updatedAt: formatDateTime(item.updatedAt),
        amount: item.amount,
        paymentMethod: item.bank ? 'Bank' : item?.crypto ? 'CRYPTO' : 'UPI',
        bank: item.bank?.bankName || item.upi?.upiId || '-',
        walletAddress: item.crypto?.walletAddress || '-',
        status: item.status,
        remark: item.remark ? 'View' : '-',
        rawRemark: item.remark,
      })),
    [withdrawHistory]
  );

  const columns: Column<WithdrawRow>[] = [
    { key: 'txnId', label: 'TXN REF ID' },
    { key: 'requestAt', label: 'REQUEST AT' },
    { key: 'updatedAt', label: 'UPDATED AT' },
    {
      key: 'amount',
      label: 'AMOUNT',
      render: (value) => <span className="">{value}</span>,
    },
    { key: 'paymentMethod', label: 'PAYMENT METHOD' },
    { key: 'bank', label: 'BANK / UPI' },
    {
      key: 'walletAddress',
      label: 'WALLET ADDRESS',
      render: (value: string) =>
        value && value !== '-' ? (
          <span className="inline-flex items-center gap-1.5">
            {value.length > 11 ? `${value.slice(0, 6)}...${value.slice(-4)}` : value}
            <button
              type="button"
              onClick={async () => {
                const success = await copy(value);
                if (success) {
                  showToastMessage('success', 'Copied to clipboard!');
                }
              }}
              className="hover:opacity-70 hover:scale-110 transition-all duration-150"
              aria-label="Copy wallet address"
            >
              <Icons.copy className="w-3.5 h-3.5" />
            </button>
          </span>
        ) : (
          <span>-</span>
        ),
    },
    {
      key: 'status',
      label: 'STATUS',
      render: (value) => (
        <span className={`px-2 py-1 text-xs rounded-[8px] border ${getStatusClass(value)}`}>
          {value}
        </span>
      ),
    },
    {
      key: 'remark',
      label: 'REMARK',
      render: (_, row) =>
        row.rawRemark ? (
          <button type="button" onClick={() => setSelectedRow(row)} className="">
            <Icons.openEye size={15} />
          </button>
        ) : (
          <span>-</span>
        ),
    },
  ];

  return (
    <div className="p-2">
      <div className="flex flex-col md:flex-row md:items-center justify-end gap-4 mt-10 my-2 p-1">
        <DatePickerInput
          value={fromDate}
          onChange={(value) => {
            setCurrentPage(1);
            setFromDate(value);
          }}
          wrapperClassName="!w-full md:!max-w-[255px] block"
        />
        <DatePickerInput
          value={toDate}
          onChange={(value) => {
            setCurrentPage(1);
            setToDate(value);
          }}
          wrapperClassName="!w-full md:!max-w-[255px] block"
        />
        <PageSizeSelector
          pageSize={limit}
          pageSizeOptions={[10, 25, 50, 100]}
          onPageSizeChange={(size) => {
            setLimit(size);
            setCurrentPage(1);
          }}
        />
      </div>

      <DataTable<WithdrawRow>
        columns={columns}
        data={rows}
        isLoading={isLoading}
        theadStyle={{ background: 'linear-gradient(#fec733, #fbac40)' }}
        headerRowClassName="text-black"
        headerCellClassName="border border-[#e09518]"
        rowBaseClassName="border-b border-l-0"
        rowClassName={(_, i) =>
          i % 2 === 0
            ? 'bg-[#fffbe6] dark:bg-darkPanelBg text-black dark:text-white'
            : 'bg-white dark:bg-darkPanelBg text-black dark:text-white'
        }
        cellBaseClassName="border border-gray-200"
      />

      <RemarkModal
        isOpen={Boolean(selectedRow)}
        onClose={() => setSelectedRow(null)}
        remark={selectedRow?.rawRemark ?? undefined}
      />

      <Pagination
        totalItems={withdrawHistory?.pagination.totalItems || 0}
        currentPage={currentPage}
        pageSize={limit}
        onPageChange={setCurrentPage}
        onPageSizeChange={(size) => {
          setLimit(size);
          setCurrentPage(1);
        }}
        showEntriesInfo
      />
    </div>
  );
};

export default WithdrawHistorySection;
