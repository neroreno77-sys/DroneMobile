import type { ReactNode } from 'react';

interface MobileShellProps {
  children: ReactNode;
}

export function MobileShell({ children }: MobileShellProps) {
  return (
    <div className="min-h-screen bg-[#edf0f1] px-0 sm:px-4 sm:py-5">
      <div className="mx-auto flex min-h-screen max-w-[430px] flex-col overflow-hidden bg-[#f8f9fb] shadow-[0_14px_50px_rgba(15,45,50,0.14)] sm:min-h-[844px] sm:rounded-[28px] sm:border sm:border-white">
        {children}
      </div>
    </div>
  );
}
