import { useGetFancyProfitLossQuery } from '@/store/api/booksetApi';
import { useParams } from 'react-router-dom';
import ReactDOM from 'react-dom';
import { Icons } from '@/utils/Icons';
import React, { useMemo } from 'react';
import { useLockBodyScroll } from '@/hooks';
interface BookListModalProps {
  open: boolean;
  onClose: () => void;
  selectionId: string | number | undefined;
  marketId: string;
}
const BookListModal = ({ open, onClose, selectionId, marketId }: BookListModalProps) => {
  useLockBodyScroll(open);
  const { eventId } = useParams();
  const queryParams = useMemo(() => {
    return {
      eventId: Number(eventId),
      selectionId: selectionId ? String(selectionId) : '',
      marketId: marketId!,
    };
  }, [eventId, selectionId]);

  const { data, isLoading, error } = useGetFancyProfitLossQuery(queryParams, { skip: !open });

  const rows = Array.isArray(data) ? data : [];

  return ReactDOM.createPortal(
    <div
      className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/60 backdrop-blur-sm px-3"
      onClick={onClose}
    >
      {/* Modal Box */}
      <div
        className="w-full max-w-md bg-white rounded-[6px] shadow-2xl overflow-hidden animate-fadeIn"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div
          className="flex justify-between items-center px-5 py-3"
          style={{ background: 'linear-gradient(#fec733, #fbac40)' }}
        >
          <h2 className="text-base font-bold text-black">BOOK LIST</h2>
          <button onClick={onClose} className="text-black hover:opacity-70">
            <Icons.close size={20} />
          </button>
        </div>

        {/* Table */}
        <div className="max-h-[400px] overflow-y-auto">
          <table className="w-full text-left text-sm border-collapse">
            <thead>
              <tr className="bg-gray-100 text-black">
                <th className="p-2 px-4 border border-gray-200 font-semibold">Runner Name</th>
                <th className="p-2 px-4 border border-gray-200 font-semibold">Profit/Loss</th>
              </tr>
            </thead>
            <tbody>
              {isLoading && (
                <tr>
                  <td className="p-3 text-center text-black" colSpan={2}>
                    Loading...
                  </td>
                </tr>
              )}

              {!isLoading && error && (
                <tr>
                  <td colSpan={2} className="p-3 text-center text-red-500 font-semibold">
                    Failed to fetch data
                  </td>
                </tr>
              )}

              {!isLoading && !error && rows.length === 0 && (
                <tr>
                  <td colSpan={2} className="p-3 text-center text-black font-medium">
                    No Data Found
                  </td>
                </tr>
              )}

              {!isLoading &&
                !error &&
                rows.map((item: any, i: number) => (
                  <tr key={i} className={`${i % 2 === 0 ? 'bg-gray-100' : 'bg-white'} text-black`}>
                    <td className="p-3 px-4 border border-gray-200 capitalize">{item.position}</td>
                    <td
                      className={`p-3 px-4 border border-gray-200 font-semibold ${
                        item?.profit_or_loss < 0
                          ? 'text-red-600'
                          : item?.profit_or_loss > 0
                            ? 'text-green-600'
                            : ''
                      }`}
                    >
                      {item?.profit_or_loss?.toFixed(2)}
                    </td>
                  </tr>
                ))}
            </tbody>
          </table>
        </div>

        {/* Footer */}
        <div className="flex justify-center py-3 border-t border-gray-200">
          <button
            onClick={onClose}
            className="px-4 py-1 border border-red-500 text-red-500 rounded text-[13px] hover:bg-red-50"
          >
            Close
          </button>
        </div>
      </div>
    </div>,
    document.body
  );
};

export default React.memo(BookListModal);
