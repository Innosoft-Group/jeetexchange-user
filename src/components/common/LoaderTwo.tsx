import { cn } from '@/utils';
import { Icons } from '@/utils/Icons';
import React from 'react';

function LoaderTwo({ text = 'Loading...', className }: { text: string; className?: string }) {
  return (
    <div className={cn('w-full flex flex-col gap-2 items-center', className)}>
      <span className="inline-block h-6 w-6 animate-spin">
        <Icons.Loading className="h-6 w-6" />
      </span>
      <span className="text-[16px] font-medium"> {text}</span>
    </div>
  );
}

export default LoaderTwo;
