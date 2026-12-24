import React from 'react';
import { useController, Control } from 'react-hook-form';

type Option = {
  label: string;
  value: string;
};

type FormSelectProps = {
  name: string;
  control: Control<any>;
  label?: string;
  required?: boolean;
  options: Option[];
};

const FormSelect = ({ name, control, label, required = false, options }: FormSelectProps) => {
  const {
    field,
    fieldState: { error },
  } = useController({ name, control });

  return (
    <div className="space-y-1">
      {label && (
        <label className="text-[12px] sm:text-sm font-medium text-gray-700 dark:text-slate-200">
          {label}
          {required && <span className="text-red-500">*</span>}
        </label>
      )}

      <select
        {...field}
        className={`h-[38px]  w-full px-2 md:px-3 rounded-lg  border text-black text-[12px] sm:text-sm
          ${error ? 'border-red-500' : 'border-[#fec733] dark:border-[#808080]'}`}
      >
        <option value="">Select</option>

        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>

      {error && <p className="text-red-500 text-xs">{error.message}</p>}
    </div>
  );
};

export default FormSelect;
