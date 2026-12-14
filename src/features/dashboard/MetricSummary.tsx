import { Activity, CheckCircle2, PackageCheck, Plane } from 'lucide-react';

interface MetricSummaryProps {
  activeMissions: number;
  completedMissions: number;
}

export function MetricSummary({ activeMissions, completedMissions }: MetricSummaryProps) {
  const metrics = [
    { label: 'Drone Siaga', value: '04', icon: Plane, color: 'bg-[#dcfaf5] text-[#078276]' },
    { label: 'Misi Aktif', value: String(activeMissions).padStart(2, '0'), icon: Activity, color: 'bg-[#e2f7f2] text-[#42a890]' },
    { label: 'Pengiriman Selesai', value: String(completedMissions).padStart(2, '0'), icon: CheckCircle2, color: 'bg-[#edf1f4] text-slate-500' },
  ];
  return <div className="grid grid-cols-3 gap-2">{metrics.map(({ label, value, icon: Icon, color }) => <div key={label} className="rounded-xl border border-slate-100 bg-white px-2 py-3 shadow-[0_4px_14px_rgba(30,55,70,0.035)]"><div className={`mb-2 flex h-6 w-6 items-center justify-center rounded-lg ${color}`}><Icon size={13} /></div><p className="text-[16px] font-bold leading-none text-slate-800">{value}</p><p className="mt-1 text-[7px] font-medium leading-3 text-slate-400">{label}</p></div>)}</div>;
}
