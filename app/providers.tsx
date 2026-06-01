'use client';

import { ReactNode } from 'react';
import { CursorProvider } from '@/components/cursor/CursorProvider';
import { ScrollProvider } from '@/components/scroll/ScrollProvider';
import { PageLoader } from '@/components/loader/PageLoader';

export function Providers({ children }: { children: ReactNode }) {
  return (
    <ScrollProvider>
      <CursorProvider>
        <PageLoader />
        {children}
      </CursorProvider>
    </ScrollProvider>
  );
}
