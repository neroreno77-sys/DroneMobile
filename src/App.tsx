import { useEffect } from 'react';
import { AppProvider, useApp } from '@/context/AppContext';
import { MobileShell } from '@/components/layout/MobileShell';
import { BottomNavBar } from '@/components/layout/BottomNavBar';
import { LoginPage } from '@/features/auth/LoginPage';
import { RegisterPage } from '@/features/auth/RegisterPage';
import { ResetPasswordPage } from '@/features/auth/ResetPasswordPage';
import { DashboardPage } from '@/features/dashboard/DashboardPage';
import { OrderPage } from '@/features/order/OrderPage';
import { LiveTrackingPage } from '@/features/live/LiveTrackingPage';
import { HandoverPage } from '@/features/handover/HandoverPage';
import { HistoryPage } from '@/features/history/HistoryPage';
import { AccountSettingsPage } from '@/features/account/AccountSettingsPage';

function NoticeToast() {
  const { notice, clearNotice } = useApp();
  useEffect(() => {
    if (!notice) return;
    const timeout = window.setTimeout(clearNotice, 3000);
    return () => window.clearTimeout(timeout);
  }, [clearNotice, notice]);
  if (!notice) return null;
  return <div className="fixed left-1/2 top-4 z-[60] w-[calc(100%-32px)] max-w-[398px] -translate-x-1/2 rounded-xl bg-[#123e3c] px-4 py-3 text-[9px] font-semibold text-white shadow-2xl">{notice}</div>;
}

function AuthenticatedApp() {
  const { activeTab } = useApp();
  let page = <DashboardPage />;
  if (activeTab === 'order') page = <OrderPage />;
  if (activeTab === 'live') page = <LiveTrackingPage />;
  if (activeTab === 'handover') page = <HandoverPage />;
  if (activeTab === 'history') page = <HistoryPage />;
  if (activeTab === 'account') page = <AccountSettingsPage />;
  return <><div className="min-h-screen">{page}</div><BottomNavBar /></>;
}

function AppContent() {
  const { user, authMode } = useApp();
  if (!user) {
    const authPage = authMode === 'register' ? <RegisterPage /> : authMode === 'reset' ? <ResetPasswordPage /> : <LoginPage />;
    return <MobileShell><NoticeToast />{authPage}</MobileShell>;
  }
  return <MobileShell><NoticeToast /><AuthenticatedApp /></MobileShell>;
}

function App() {
  return <AppProvider><AppContent /></AppProvider>;
}

export default App;
