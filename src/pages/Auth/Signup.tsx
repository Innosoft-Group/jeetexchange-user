import { Link } from 'react-router-dom';
import { Controller } from 'react-hook-form';
import { Loader2, UserPlus } from 'lucide-react';
import CustomInput from '@/components/common/CustomInput';
import CustomInputTwo from '@/components/common/CustomInputTwo';
import OtpTimer from '@/components/common/OtpTimer';
import PhoneInput from '@/components/common/PhoneInput';
import { buildTelegramLink, buildWhatsappLink, socialLinks } from '@/utils/constants';
import { useGetContactSupportQuery } from '@/apis/userApi';
import AuthLayout from './components/AuthLayout';
import {
  authInputClass,
  authLabelClass,
  authOtpButtonClass,
  authSubmitClass,
} from './components/authStyles';
import { useRegister } from './hooks/useRegister';

function Signup() {
  const {
    form,
    isValidField,
    setPhone,
    showOtpField,
    timeLeft,
    active,
    referralCode,
    otpLoading,
    registerLoading,
    handleSendOtp,
    handleResetOtpField,
    handleSubmitForm,
  } = useRegister();

  const { control, handleSubmit } = form;

  const { data: contactSupport } = useGetContactSupportQuery();

  const whatsappLink = buildWhatsappLink(contactSupport?.whatsapp);
  const telegramLink = buildTelegramLink(contactSupport?.telegram);

  const contactLinks = [
    ...(whatsappLink ? [{ platform: 'whatsapp', url: whatsappLink }] : []),
    ...(telegramLink ? [{ platform: 'telegram', url: telegramLink }] : []),
    ...socialLinks,
  ];

  return (
    <AuthLayout icon={<UserPlus size={22} />} title="Sign Up" subtitle="Create your Account">
      <form onSubmit={handleSubmit(handleSubmitForm)} className="mt-6 space-y-4">
        {/* First + Last Name */}
        <div className="flex gap-2">
          <CustomInputTwo
            name="firstName"
            control={control}
            label="First Name"
            labelClassName={authLabelClass}
            inputClassName={authInputClass}
            placeholder="John"
            className="flex-1"
            inputRules={{
              onlyAlphabet: true,
              maxLength: 50,
              noSpace: true,
            }}
          />
          <CustomInputTwo
            name="lastName"
            control={control}
            label="Last Name"
            labelClassName={authLabelClass}
            inputClassName={authInputClass}
            placeholder="Doe"
            className="flex-1"
            inputRules={{
              onlyAlphabet: true,
              maxLength: 50,
              noSpace: true,
            }}
          />
        </div>

        {/* Username */}
        <CustomInputTwo
          name="username"
          control={control}
          label="Username"
          labelClassName={authLabelClass}
          inputClassName={authInputClass}
          placeholder="username"
          autoComplete="username"
          inputRules={{
            pattern: /^[a-zA-Z0-9]+$/,
            noSpace: true,
            maxLength: 50,
          }}
        />

        {/* Phone + OTP */}
        <div className="space-y-2">
          <label htmlFor="phone" className="text-sm text-white">
            Phone Number
          </label>

          <Controller
            name="phone"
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
                      <Loader2 className="h-4 w-4 animate-spin" />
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
                inputType="numeric"
                placeholder="Enter OTP"
                className="!mt-0"
                maxLength={6}
              />
            </>
          )}
        </div>

        {/* Referral */}
        <CustomInputTwo
          name="referralCode"
          control={control}
          label="Referral Code"
          labelClassName={authLabelClass}
          inputClassName={`${authInputClass} disabled:opacity-100`}
          type="text"
          placeholder="916B65CF"
          autoComplete="referral"
          disabled={!!referralCode}
        />

        {/* Password */}
        <CustomInputTwo
          name="password"
          control={control}
          label="Password"
          labelClassName={authLabelClass}
          inputClassName={authInputClass}
          toggleIconClassName="text-black dark:text-black"
          type="password"
          placeholder="Abcd@1234"
          autoComplete="new-password"
          inputRules={{
            noSpace: true,
            maxLength: 20,
          }}
        />

        <button
          type="submit"
          disabled={registerLoading || !isValidField}
          className={authSubmitClass}
        >
          {registerLoading ? <Loader2 className="h-5 w-5 animate-spin" /> : 'SIGN UP'}
        </button>
      </form>

      <div className="mt-6 text-center text-xs">
        <span className="text-gray-300">Already have an account? </span>
        <Link to="/login" className="font-semibold text-secondaryBg hover:underline">
          Login
        </Link>
      </div>

      {/* Divider */}
      <div className="my-4 border-b border-dashed border-white/40" />

      {/* Social Section */}
      <div className="text-center">
        <p className="mb-4 text-[12px] text-gray-300">Connect with us</p>
        <div className="flex flex-wrap justify-center gap-1">
          {contactLinks.map(({ platform, url }) => {
            if (!url) return null;
            return (
              <a
                key={platform}
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-black bg-[#FCFCFC] hover:bg-[#EBBE71]"
              >
                <img src={`/images/social/${platform}.png`} alt={platform} />
              </a>
            );
          })}
        </div>
      </div>
    </AuthLayout>
  );
}

export default Signup;
