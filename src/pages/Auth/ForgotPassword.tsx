import { Link, useNavigate } from 'react-router-dom';
import { Controller } from 'react-hook-form';
import { BiLoaderCircle } from 'react-icons/bi';
import { LockKeyhole } from 'lucide-react';
import CustomInput from '@/components/common/CustomInput';
import PhoneInput from '@/components/common/PhoneInput';
import OtpTimer from '@/components/common/OtpTimer';
import AuthLayout from './components/AuthLayout';
import {
  authInputClass,
  authLabelClass,
  authOtpButtonClass,
  authSubmitClass,
} from './components/authStyles';
import { useForgotPassword } from './hooks/useForgotPassword';

function ForgotPassword() {
  const navigate = useNavigate();

  const {
    form,
    setPhone,
    showOtpField,
    timeLeft,
    active,
    otpLoading,
    resetLoading,
    handleSendOtp,
    handleResetOtpField,
    handleSubmitForm,
  } = useForgotPassword({ onSuccess: () => navigate('/login') });

  const { control, handleSubmit } = form;

  return (
    <AuthLayout
      icon={<LockKeyhole size={22} />}
      title="Forgot Password"
      subtitle="Verify your phone number to set a new password"
    >
      <form onSubmit={handleSubmit(handleSubmitForm)} className="mt-6 space-y-4">
        <div className="space-y-2">
          <label htmlFor="phone" className="text-sm text-white">
            Phone Number
          </label>

          <Controller
            name="mobile"
            control={control}
            defaultValue=""
            render={({ field, fieldState: { error } }) => (
              <>
                <div className="flex gap-2">
                  <PhoneInput
                    value={field.value}
                    onChange={(phoneData) => {
                      setPhone(phoneData);
                      return field.onChange(phoneData.fullNumber);
                    }}
                    disabled={active}
                  />

                  <button
                    type="button"
                    onClick={active ? handleResetOtpField : handleSendOtp}
                    disabled={otpLoading}
                    className={authOtpButtonClass}
                  >
                    {otpLoading ? (
                      <BiLoaderCircle className="animate-spin" size={16} />
                    ) : active ? (
                      'Change?'
                    ) : (
                      'Send OTP'
                    )}
                  </button>
                </div>
                {error && <p className="text-xs text-red-500">{error.message}</p>}
              </>
            )}
          />

          {showOtpField && (
            <>
              <div className="w-fit ml-auto">
                <OtpTimer timeLeft={timeLeft} active={active} onResend={handleSendOtp} />
              </div>

              <CustomInput
                name="otp"
                control={control}
                label="OTP"
                labelClassName={authLabelClass}
                inputClassName={authInputClass}
                type="text"
                className="!mt-0"
                inputType="numeric"
                placeholder="Enter OTP"
                maxLength={6}
              />
            </>
          )}
        </div>

        <CustomInput
          name="newPassword"
          control={control}
          label="New Password"
          labelClassName={authLabelClass}
          inputClassName={authInputClass}
          toggleIconClassName="text-black"
          type="password"
          placeholder="Enter new password"
          maxLength={20}
        />

        <CustomInput
          name="confirmPassword"
          control={control}
          label="Confirm Password"
          labelClassName={authLabelClass}
          inputClassName={authInputClass}
          toggleIconClassName="text-black"
          type="password"
          placeholder="Re-enter new password"
          maxLength={20}
        />

        <button type="submit" disabled={resetLoading || !showOtpField} className={authSubmitClass}>
          {resetLoading ? <BiLoaderCircle className="animate-spin" size={20} /> : 'RESET PASSWORD'}
        </button>
      </form>

      <div className="mt-6 text-center text-xs">
        <span className="text-gray-300">Remember your password? </span>
        <Link to="/login" className="font-semibold text-secondaryBg hover:underline">
          Login
        </Link>
      </div>
    </AuthLayout>
  );
}

export default ForgotPassword;
