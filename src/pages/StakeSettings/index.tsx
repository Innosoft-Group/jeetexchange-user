import React, { useEffect } from 'react';
import { useForm, useFieldArray, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { StakeFormValues, stakeSchema } from '@/utils/validations';
import { useNavigate } from 'react-router-dom';
import { Icons } from '@/utils/Icons';
import LoaderTwo from '@/components/common/LoaderTwo';
import Partners from '@/components/common/Partners';
import PageHeading from '@/components/common/PageHeading';
import { useGetStakeSetQuery, useUpdateStakeSetMutation } from '@/store/api/stakesApi';
import { toast } from 'react-toastify';

const StakeSettings = () => {
  const { data: stakes, isLoading: stakesLoader } = useGetStakeSetQuery();
  const stakesArr = stakes?.stakeSet ?? [];
  const [updateStakeSet, { isLoading: isUpdatingStakes }] = useUpdateStakeSetMutation();
  const navigate = useNavigate();

  const {
    control,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<StakeFormValues>({
    resolver: zodResolver(stakeSchema),
    defaultValues: { stakes: [] },
  });

  const { fields } = useFieldArray({
    control,
    name: 'stakes',
  });

  useEffect(() => {
    if (stakesArr.length > 0) {
      reset({ stakes: stakesArr });
    }
  }, [stakesArr, reset]);

  const onSubmit = async (data: StakeFormValues) => {
    const toastId = { id: 'stake-setting' };
    try {
      const res = await updateStakeSet({ data: data.stakes }).unwrap();
      toast.success(res.message);
    } catch (err: any) {
      toast.error(err?.data?.message || 'Failed to update stake set');
    }
  };

  if (stakesLoader)
    return <LoaderTwo text={'Loading Stakes...'} className="justify-center my-10" />;
  if (stakesArr.length === 0)
    return <div className="w-full my-10 text-center text-lg">No Stakes Available.</div>;

  return (
    <div className="md:px-2  mt-1">
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="bg-white dark:bg-darkPanelBg rounded-b-[5px] pb-10"
        style={{ boxShadow: '0 0 1rem #0000001a' }}
      >
        <PageHeading title="Set Stake" className="text-black dark:text-white" />

        <div className="w-full border border-gray-300 mt-1 grid grid-cols-[min-content_1fr_1fr]">
          {/* Table header */}
          <div
            className="px-4 py-1 text-black dark:text-white text-[12px] border-r border-gray-300 font-medium"
            style={{ background: 'linear-gradient(#fec733, #fbac40)' }}
          >
            ID
          </div>
          <div
            className="px-4 py-1 text-black dark:text-white text-[12px] border-r border-gray-300 font-medium"
            style={{ background: 'linear-gradient(#fec733, #fbac40)' }}
          >
            Button Name
          </div>
          <div
            className="px-4 py-1 text-black dark:text-white text-[12px] font-medium"
            style={{ background: 'linear-gradient(#fec733, #fbac40)' }}
          >
            Button Value
          </div>

          {/* Table rows */}
          {fields.map((field, index) => (
            <React.Fragment key={field.id}>
              <div className="px-2 py-1 flex items-center text-black dark:text-white text-[12px] border-t border-r border-gray-200 bg-white dark:bg-transparent">
                {index + 1}
              </div>

              <div className="px-2 py-2 border-t border-r border-gray-200 bg-white dark:bg-transparent">
                <Controller
                  name={`stakes.${index}.label`}
                  control={control}
                  render={({ field, fieldState: { error } }) => (
                    <>
                      <input
                        {...field}
                        type="text"
                        className="w-full border border-[#FEC733] dark:border-white/80 dark:bg-transparent px-3 py-1 text-black text-[12px] outline-none rounded-[4px] dark:text-white"
                      />
                      {error && <span className="text-xs text-red-500">{error.message}</span>}
                    </>
                  )}
                />
              </div>

              <div className="px-2 py-2 border-t border-gray-200 bg-white dark:bg-transparent">
                <Controller
                  name={`stakes.${index}.value`}
                  control={control}
                  render={({ field, fieldState: { error } }) => (
                    <>
                      <input
                        type="text"
                        inputMode="numeric"
                        value={field.value || ''}
                        className="w-full border border-[#FEC733] dark:border-white/80 px-3 py-1 text-black text-[12px] outline-none rounded-[4px] dark:bg-transparent dark:text-white"
                        onChange={(e) => {
                          const val = e.target.value;
                          if (!/^\d*$/.test(val)) return;
                          const cleaned = val.replace(/^0+/, '') || '0';
                          field.onChange(Number(cleaned));
                        }}
                      />
                      {error && <span className="text-xs text-red-500">{error.message}</span>}
                    </>
                  )}
                />
              </div>
            </React.Fragment>
          ))}
        </div>

        <button
          type="submit"
          disabled={isUpdatingStakes || stakesArr.length === 0}
          className="mt-4 w-fit flex items-center justify-center rounded-full bg-[#111020] text-white text-[14px] font-bold px-[50px] py-3 ml-0 disabled:opacity-50 hover:opacity-90"
          style={{ border: '1px solid var(--secondary-bgcolork)', filter: 'var(--btn-dropshadow)' }}
        >
          {isUpdatingStakes ? <LoaderTwo text="Saving..." /> : 'Submit'}
        </button>
      </form>
    </div>
  );
};

export default StakeSettings;
