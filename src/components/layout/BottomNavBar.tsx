import { ClipboardList, History, Home, Radio, Truck } from 'lucide-react';
import { useApp } from '@/context/AppContext';

const navItems = [
  { id: 'dashboard', label: 'Dashboard', icon: Home },
  { id: 'order', label: 'Order', icon: ClipboardList },
  { id: 'live', label: 'Live', icon: Radio },
  { id: 'handover', label: 'Handover', icon: Truck },
  { id: 'history', label: 'Riwayat', icon: History },
];

export function BottomNavBar() {
  const { activeTab, setActiveTab } = useApp();
  return (
    <nav className="fixed bottom-0 left-1/2 z-40 flex h-[68px] w-full max-w-[430px] -translate-x-1/2 items-start justify-around border-t border-slate-100 bg-white/95 px-2 pt-2 shadow-[0_-5px_20px_rgba(22,49,58,0.07)] backdrop-blur">
      {navItems.map(({ id, label, icon: Icon }) => {
        const active = activeTab === id;
        return (
          <button key={id} type="button" onClick={() => setActiveTab(id)} className={`group flex w-[68px] flex-col items-center gap-1 rounded-xl px-1 py-1 text-[8px] font-semibold transition ${active ? 'text-[#08786e]' : 'text-slate-400 hover:text-slate-600'}`}>
            <span className={`flex h-7 w-9 items-center justify-center rounded-[10px] transition ${active ? 'bg-[#b7f5ea] text-[#08786e]' : 'bg-transparent'}`}><Icon size={16} strokeWidth={active ? 2.4 : 1.9} /></span>
            <span>{label}</span>
          </button>
        );
      })}
    </nav>
  );
}
