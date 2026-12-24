type Props = {
  bankName: string;
  accountHolder: string;
  accountNumber: string;
  ifsc: string;
  type: string;
  minDepositAmount?: string;
  maxDepositAmount?: string;
};

const Field = ({ label, value }: { label: string; value: string }) => (
  <div>
    <p className="text-sm font-medium mb-1 text-black dark:text-white">{label}</p>
    <div className="h-[44px] bg-[#D9D9D9] border border-[#fec733] dark:border-[#808080] rounded-[10px] px-2.5 flex items-center text-black">
      {value}
    </div>
  </div>
);

const BankDetailsCard = ({
  bankName,
  accountHolder,
  accountNumber,
  ifsc,
  type,
  minDepositAmount,
  maxDepositAmount,
}: Props) => {
  return (
    <div className="p-2 md:p-3 rounded-[20px] bg-white dark:bg-darkPanelBg border border-[#fec733] dark:border-[#808080] space-y-4">
      <Field label="Bank" value={bankName} />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Field label="A/C Holder" value={accountHolder} />
        <Field label="IFSC" value={ifsc} />
        <Field label="A/C No" value={accountNumber} />
        <Field label="Type" value={type} />
        {(minDepositAmount !== undefined || maxDepositAmount !== undefined) && (
          <>
            <Field label="Min Deposit" value={minDepositAmount ?? '-'} />
            <Field label="Max Deposit" value={maxDepositAmount ?? '-'} />
          </>
        )}
      </div>
    </div>
  );
};

export default BankDetailsCard;
