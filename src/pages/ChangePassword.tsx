import React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { changePasswordSchema, ChangePasswordFormData } from '@/utils/validations';
import { useChangePasswordMutation } from '@/store/api/authApi';
import PageHeading from '@/components/common/PageHeading';
import Partners from '@/components/common/Partners';
import PasswordInput from '@/components/common/PasswordInput';
import { toast } from 'react-toastify';

interface ChangePasswordProps {
  setShowChangePasswordModal?: React.Dispatch<React.SetStateAction<boolean>>;
}

function ChangePassword({ setShowChangePasswordModal }: ChangePasswordProps) {
  const [changePassword, { isLoading }] = useChangePasswordMutation();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<ChangePasswordFormData>({
    resolver: zodResolver(changePasswordSchema),
    mode: 'onSubmit',
    defaultValues: { oldPassword: '', newPassword: '', confirmPassword: '' },
  });

  const onSubmit = async (data: ChangePasswordFormData) => {
    const toastId = { id: 'change-password' };
    try {
      await changePassword({
        oldPassword: data.oldPassword.trim(),
        newPassword: data.newPassword.trim(),
      }).unwrap();
      toast.success('Password changed successfully!');
      reset();
      setShowChangePasswordModal?.(false);
    } catch (err: any) {
      toast.error(err?.data?.message || 'Failed to change password. Please try again.');
    }
  };

  return (
    <div className="mt-1  md:mx-2 mb-6 font-sans text-black dark:bg-darkPanelBg dark:text-white">
      <PageHeading title="Change Password" className="text-black dark:text-white" />

      <div
        className="bg-white dark:bg-darkPanelBg py-1 px-1 min-h-[400px]"
        style={{ boxShadow: '0 0 1rem #0000001a' }}
      >
        <form onSubmit={handleSubmit(onSubmit)}>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-4 mt-4 md:mt-0">
            <PasswordInput
              label="Old Password"
              registration={register('oldPassword')}
              error={errors.oldPassword?.message}
              autoComplete="current-password"
            />
            <PasswordInput
              label="New Password"
              registration={register('newPassword')}
              error={errors.newPassword?.message}
              autoComplete="new-password"
            />
            <PasswordInput
              label="Confirm Password"
              registration={register('confirmPassword')}
              error={errors.confirmPassword?.message}
              autoComplete="new-password"
              onPaste={(e) => e.preventDefault()}
            />
          </div>

          <button
            type="submit"
            disabled={isSubmitting || isLoading}
            className="flex items-center justify-center rounded-full font-bold w-fit disabled:opacity-50"
            style={{
              padding: '12px 50px',
              fontSize: '14px',
              backgroundColor: '#111020',
              color: '#fff',
              border: '1px solid var(--secondary-bgcolork)',
              filter: 'var(--btn-dropshadow)',
            }}
          >
            {isSubmitting || isLoading ? 'Updating...' : 'Update'}
          </button>
        </form>
      </div>
    </div>
  );
}

export default ChangePassword;
