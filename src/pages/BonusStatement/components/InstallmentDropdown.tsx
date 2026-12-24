import { format } from 'date-fns';
import React from 'react';

export interface InstallmentData {
  id: number;
  installmentNo: number;
  amount: number;
  releaseDate: string | null;
  status: string;
  rejectReason: string | null;
}

interface InstallmentRowsProps {
  installments: InstallmentData[];
  turnoverRequired: number;
  isOpen: boolean;
  setIsReasonModal: (value: boolean) => void;
  setReason: (value: string) => void;
}

export const InstallmentRows: React.FC<InstallmentRowsProps> = ({
  installments,
  isOpen,
  turnoverRequired,
  setIsReasonModal,
  setReason,
}) => {
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'CLAIMED':
        return 'text-[#2E70E8] dark:text-white bg-[#2E70E84D]';
      case 'PENDING':
        return 'text-yellow-600 bg-yellow-100';
      case 'EXPIRED':
        return 'text-red-500 bg-red-100';
      case 'REJECTED':
        return 'text-red-600 bg-red-100';
      case 'APPROVED':
        return 'text-green-700 bg-green-100';
      case 'COMPLETED':
        return 'text-emerald-700 bg-emerald-100';
      default:
        return 'text-gray bg-gray/30';
    }
  };

  const handleStatusClick = (status: string, rejectReason: string | null) => {
    if (status === 'REJECTED') {
      setReason(rejectReason || 'No reason provided');
      setIsReasonModal(true);
    }
  };

  const installmentTurnovers = new Array(installments.length).fill(
    turnoverRequired / installments.length
  );
  let runningTotal = 0;
  const cumulativeTurnovers = installmentTurnovers.map((amount) => {
    runningTotal += amount;
    return runningTotal.toFixed(2);
  });

  if (!isOpen) return null;

  return (
    <tr className="">
      <td colSpan={10} className="py-4 px-6 space-y-3">
        {installments.map((installment, index) => (
          <div
            key={index}
            className="flex gap-12 items-center text-sm text-black dark:text-white border dark:border-white/50 px-2 py-1.5 rounded-md"
          >
            {/* Installment No */}
            <div>
              <div className=" text-xs mb-1 font-medium">Installment No</div>
              <div className=" font-bold text-base">{installment.installmentNo}</div>
            </div>

            {/* Amount */}
            <div>
              <div className="text-xs mb-1 font-medium">Amount</div>
              <div className=" font-semibold">₹{Number(installment.amount).toFixed(2)}</div>
            </div>

            {/* Total Turnover Required */}
            <div>
              <div className="text-xs mb-1 font-medium">Total Turnover Required</div>
              <div className=" font-semibold w-full inline-flex justify-center">
                {cumulativeTurnovers[index] || '-'}
              </div>
            </div>

            {/* Release Date */}
            <div>
              <div className="text-xs mb-1 font-medium">Release Date</div>
              <div className="font-semibold text-xs w-full inline-flex justify-center">
                {installment?.releaseDate
                  ? format(new Date(installment?.releaseDate), 'dd/MM/yyyy hh:mm a')
                  : '-'}
              </div>
            </div>

            {/* Status Badge */}
            <div className="flex justify-end">
              <span
                className={`px-4 py-1.5 rounded-full text-xs font-bold uppercase shadow-md ${getStatusColor(installment.status)} ${
                  installment.status === 'REJECTED' ? 'cursor-pointer hover:opacity-80' : ''
                }`}
                onClick={() => handleStatusClick(installment.status, installment.rejectReason)}
              >
                {installment.status}
              </span>
            </div>
          </div>
        ))}
      </td>
    </tr>
  );
};
