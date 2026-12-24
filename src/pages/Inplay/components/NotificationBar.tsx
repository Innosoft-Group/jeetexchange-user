import { useGetNotificationsQuery } from '@/store/api/contentApi';
import { Icons } from '@/utils/Icons';
import React from 'react';

function NotificationBar() {
  const { data } = useGetNotificationsQuery({ type: 'Alert' });
  const alertNotifications = data?.data?.Alert ?? [];
  if (!alertNotifications.length) return null;

  return (
    <div className="bg-market-gradient text-inplay-notifyText flex items-center gap-3 h-9 rounded-[24px] px-1 overflow-hidden">
      <span className="bg-btn-gradient p-2 rounded-full flex-shrink-0">
        <Icons.notification className="size-4" />
      </span>

      <div className="w-full overflow-hidden">
        <p className="whitespace-nowrap animate-marquee text-sm font-bold flex">
          {alertNotifications.map((notification, idx) => (
            <div
              key={idx}
              className="flex items-center gap-2 pl-3 text-sm text-foreground/90 hover:text-foreground transition-colors"
            >
              {/* Divider */}
              <span className="size-2 rounded-full shrink-0 bg-foreground" />
              {/* Content */}
              <span className="text-foreground/70 whitespace-nowrap"> {notification.body}</span>
            </div>
          ))}
        </p>
      </div>
    </div>
  );
}

export default NotificationBar;
