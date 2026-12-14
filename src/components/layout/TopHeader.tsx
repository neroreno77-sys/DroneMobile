import { Bell, ChevronLeft, CircleUserRound, ShieldCheck } from 'lucide-react';
import { useApp } from '@/context/AppContext';

interface TopHeaderProps {
  title?: string;
  subtitle?: string;
  showBack?: boolean;
  showNotification?: boolean;
}

export function TopHeader({ title = 'AeroMed Logistik', subtitle = 'Sistem Logistik Medis Otonom', showBack = false, showNotification = false }: TopHeaderProps) {
  const { setActiveTab, user } = useApp();
  return (
    <header className="sticky top-0 z-30 flex h-[58px] shrink-0 items-center justify-between border-b border-slate-100 bg-[#fbfcfd]/95 px-4 backdrop-blur">
      <div className="flex min-w-0 items-center gap-2">
        {showBack && (
          <button type="button" onClick={() => setActiveTab('dashboard')} className="mr-1 rounded-full p-1 text-slate-600 transition hover:bg-slate-100" aria-label="Kembali">
            <ChevronLeft size={18} />
          </button>
        )}
        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-[10px] bg-[#0b776d] text-white shadow-sm">
          <ShieldCheck size={18} strokeWidth={2.5} />
        </div>
        <div className="min-w-0">
          <p className="truncate text-[11px] font-bold tracking-[-0.02em] text-slate-800">{title}</p>
          <p className="truncate text-[8px] font-medium text-slate-400">{subtitle}</p>
        </div>
      </div>
      <div className="flex items-center gap-2">
        {showNotification && <button type="button" className="relative rounded-full p-1.5 text-slate-500 hover:bg-slate-100" aria-label="Notifikasi"><Bell size={15} /><span className="absolute right-1 top-1 h-1.5 w-1.5 rounded-full bg-[#ef7c67]" /></button>}
        <button type="button" onClick={() => setActiveTab('account')} className="rounded-full text-slate-500 transition hover:text-[#08786e]" aria-label={`Akun ${user?.name ?? ''}`}><CircleUserRound size={17} /></button>
      </div>
    </header>
  );
}
