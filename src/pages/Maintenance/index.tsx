import { FiTool, FiMail } from 'react-icons/fi';

import { APP_NAME } from '@/utils/appConfig';

export function MaintenancePage() {
  const message =
    "We're currently performing scheduled maintenance to improve your experience. We'll be back online shortly — thanks for your patience.";

  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-headerBg flex items-center justify-center px-4 py-10">
      {/* Ambient background glow */}
      <div className="pointer-events-none absolute -top-32 -left-32 w-80 h-80 rounded-full bg-secondaryBg/20 blur-[100px]" />
      <div className="pointer-events-none absolute -bottom-32 -right-32 w-96 h-96 rounded-full bg-secondaryBg/10 blur-[120px]" />

      <div className="relative w-full max-w-lg">
        <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-white/5 backdrop-blur-sm shadow-2xl">
          {/* Accent top bar */}
          <div className="h-1.5 w-full bg-section-gradient" />

          <div className="px-6 py-10 sm:px-10 sm:py-12 text-center">
            {/* Logo */}
            <div className="flex justify-center mb-8">
              <img src="/images/jeetexchange-logo.png" alt={APP_NAME} className=" w-32" />
            </div>

            {/* Icon badge */}
            <div className="relative inline-flex items-center justify-center mb-6">
              <span className="absolute inline-flex h-full w-full rounded-full bg-secondaryBg/40 animate-ping" />
              <span className="relative inline-flex items-center justify-center w-20 h-20 rounded-full bg-section-gradient shadow-lg">
                <FiTool className="w-9 h-9 text-[#1f2c38]" />
              </span>
            </div>

            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
              This site is under maintenance
            </h1>

            <p className="mt-3 text-sm sm:text-base leading-relaxed text-white/70 max-w-sm mx-auto">
              {message}
            </p>

            {/* Loading indicator */}
            <div className="flex items-center justify-center gap-1.5 mt-8">
              <span className="w-2 h-2 rounded-full bg-secondaryBg animate-bounce [animation-delay:-0.3s]" />
              <span className="w-2 h-2 rounded-full bg-secondaryBg animate-bounce [animation-delay:-0.15s]" />
              <span className="w-2 h-2 rounded-full bg-secondaryBg animate-bounce" />
            </div>
          </div>
        </div>

        <p className="mt-6 text-center text-xs text-white/50">
          &copy; {new Date().getFullYear()} {APP_NAME}. All rights reserved.
        </p>
      </div>
    </div>
  );
}

export default MaintenancePage;
