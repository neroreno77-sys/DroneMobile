import { ArrowUpRight, Clock3, MapPin, Package, Radio, ShieldCheck } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { TopHeader } from '@/components/layout/TopHeader';
import { FleetStatusCard } from '@/features/dashboard/FleetStatusCard';
import { MetricSummary } from '@/features/dashboard/MetricSummary';

const aerialImage = 'https://images.pexels.com/photos/6504966/pexels-photo-6504966.jpeg?auto=compress&cs=tinysrgb&h=650&w=940';

export function DashboardPage() {
  const { user, fleet, history, activeMission, setActiveTab } = useApp();
  const completedMissions = history.filter((mission) => mission.status === 'Selesai').length;
  return <><TopHeader showNotification /><main className="space-y-5 overflow-y-auto px-4 pb-24 pt-4"><section><div className="flex items-start justify-between"><div><p className="text-[9px] font-medium text-slate-500">Selamat pagi, dr. Hendry</p><h1 className="mt-1 text-[18px] font-bold tracking-[-0.035em] text-slate-800">Pusat Kendali <span className="text-[#08786e]">AeroMed</span></h1></div><div className="rounded-full bg-[#b7f5ea] px-2 py-1 text-[7px] font-bold text-[#08786e]"><ShieldCheck size={9} className="mr-1 inline" /> Sistem Aktif</div></div><p className="mt-1 text-[8px] text-slate-400">Pantau armada dan kelola pengiriman medis Anda.</p></section>
    <MetricSummary activeMissions={history.filter((mission) => mission.status === 'Dalam Perjalanan' || mission.status === 'Terjadwal').length} completedMissions={completedMissions} />
    <button type="button" onClick={() => setActiveTab('order')} className="flex w-full items-center justify-between rounded-xl bg-[#08786e] p-3 text-white shadow-[0_8px_16px_rgba(8,120,110,0.18)] transition hover:bg-[#05675e]"><span className="flex items-center gap-2 text-[10px] font-bold"><Package size={16} /> Buat Order Pengiriman Baru</span><ArrowUpRight size={15} /></button>
    <FleetStatusCard fleet={fleet} onSelect={() => setActiveTab('live')} />
    {activeMission && <section className="overflow-hidden rounded-xl border border-slate-100 bg-white shadow-[0_4px_14px_rgba(30,55,70,0.035)]"><div className="relative h-[108px] overflow-hidden"><img src={aerialImage} alt="Peta rute pengiriman AeroMed" className="h-full w-full object-cover brightness-[0.82]" /><div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(6,72,66,.25),transparent_55%)]" /><div className="absolute left-3 top-3 rounded-full bg-white/90 px-2 py-1 text-[7px] font-bold text-[#08786e]"><Radio size={9} className="mr-1 inline" /> Misi aktif</div><div className="absolute bottom-3 left-3 right-3 flex items-end justify-between text-white"><div><p className="text-[8px] font-semibold text-white/80">{activeMission.platformName}</p><p className="text-[13px] font-bold">{activeMission.destinationShort}</p></div><span className="rounded-full bg-[#08786e] px-2 py-1 text-[7px] font-bold">{activeMission.status}</span></div></div><div className="grid grid-cols-3 divide-x divide-slate-100 p-3 text-center"><div><p className="text-[7px] text-slate-400">Jarak</p><p className="mt-1 text-[10px] font-bold text-slate-700">{activeMission.distanceKm} km</p></div><div><p className="text-[7px] text-slate-400">Estimasi Tiba</p><p className="mt-1 flex items-center justify-center gap-1 text-[10px] font-bold text-slate-700"><Clock3 size={10} className="text-[#08786e]" /> {activeMission.eta}</p></div><div><p className="text-[7px] text-slate-400">Tujuan</p><p className="mt-1 flex items-center justify-center gap-1 truncate px-1 text-[9px] font-bold text-slate-700"><MapPin size={10} className="text-[#08786e]" /> {activeMission.destinationShort}</p></div></div></section>}
    <p className="text-center text-[8px] text-slate-400">Akun aktif: {user?.facility ?? 'AeroMed Logistik'}</p>
  </main></>;
}
