import React, { useEffect } from 'react';
import { X } from 'lucide-react';
import { useForm, useFieldArray } from 'react-hook-form';

import { StakeItem, useGetStakeSetQuery, useUpdateStakeSetMutation } from '@/store/api/stakesApi';
import Modal from './common/Modal';
import { toast } from 'react-toastify';

interface StakeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

interface StakeForm {
  chips: StakeItem[];
}

const StakeModal: React.FC<StakeModalProps> = ({ isOpen, onClose }) => {
  const { data: stakeData, isFetching } = useGetStakeSetQuery();
  const [updateStakes, { isLoading }] = useUpdateStakeSetMutation();

  const { control, handleSubmit, reset, register } = useForm<StakeForm>({
    defaultValues: { chips: [] },
  });

  const { fields } = useFieldArray({
    control,
    name: 'chips',
  });

  useEffect(() => {
    if (stakeData?.stakeSet) {
      reset({ chips: stakeData.stakeSet.slice(0, 6) });
    }
  }, [stakeData, reset]);

  useEffect(() => {
    if (!isOpen) reset();
  }, [isOpen, reset]);

  const onSubmit = async (data: StakeForm) => {
    try {
      await updateStakes({ data: data.chips }).unwrap();
      toast.success('Stake values updated');
      onClose();
    } catch {
      toast.error('Failed to update stake values');
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} maxWidth="520px">
      {/* Header */}
      <div className="flex items-center justify-between bg-btn-gradient px-5 py-3">
        <h2 className="text-white font-semibold text-[20px]">Set Button Value</h2>
        <button
          onClick={onClose}
          className="w-8 h-8 bg-white rounded-md flex items-center justify-center"
        >
          <X className="text-black w-5 h-5" />
        </button>
      </div>

      {/* Body */}
      <form
        onSubmit={handleSubmit(onSubmit, () =>
          toast.error('All fields are required and must be greater than 0')
        )}
        className="flex flex-col gap-5 p-5 bg-modal-bg"
      >
        <div className="bg-primary rounded-lg h-[44px] flex items-center justify-center">
          <span className="text-modal-text font-bold text-[20px]">Game Button</span>
        </div>

        {isFetching ? (
          <div className="text-modal-text text-center">Loading...</div>
        ) : (
          <div className="flex gap-5">
            {(['label', 'value'] as const).map((type, colIdx) => (
              <div key={colIdx} className="flex flex-col gap-2 w-1/2">
                <label className="text-modal-text">
                  {type === 'label' ? 'Price Label' : 'Price Value'}
                </label>

                {fields.map((field, i) => (
                  <input
                    key={field.id}
                    type="number"
                    min={1}
                    step="1"
                    inputMode="numeric"
                    {...register(`chips.${i}.${type}`, {
                      valueAsNumber: true,
                      required: true,
                      min: 1,
                    })}
                    onKeyDown={(e) =>
                      ['e', 'E', '+', '-', '.'].includes(e.key) && e.preventDefault()
                    }
                    onWheel={(e: React.WheelEvent<HTMLInputElement>) => e.currentTarget.blur()}
                    className="w-full px-4 py-1.5 bg-white border border-black rounded-md text-black no-spinner"
                  />
                ))}
              </div>
            ))}
          </div>
        )}

        <button
          type="submit"
          disabled={isLoading}
          className={`h-[48px] rounded-lg ${isLoading ? 'bg-gray-500' : 'bg-green-600'}`}
        >
          <span className="text-white">{isLoading ? 'Updating...' : 'Update'}</span>
        </button>
      </form>
    </Modal>
  );
};

export default StakeModal;
