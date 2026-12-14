import { BatteryCharging, ChevronRight, MapPin, Plane, Radio } from 'lucide-react';
import type { DronePlatform } from '@/types/drone';

interface FleetStatusCardProps {
  fleet: DronePlatform[];
  onSelect: () => void;
}

export function FleetStatusCard({ fleet, onSelect }: FleetStatusCardProps) {
  return <section><div className="mb-2 flex items-center justify-between"><h2 className="text-[12px] font-bold text-slate-800">Kesiapan Unit</h2><span className="text-[8px] font-semibold text-[#08786e]">{fleet.length} Platform Siap</span></div><div className="space-y-2">{fleet.map((drone) => <button type="button" key={drone.id} onClick={onSelect} className="flex w-full items-center gap-3 rounded-xl border border-slate-100 bg-white p-3 text-left shadow-[0_4px_14px_rgba(30,55,70,0.035)] transition hover:-translate-y-0.5 hover:border-[#a9e9df]"><div className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${drone.color === 'teal' ? 'bg-[#d9f9f1] text-[#078276]' : 'bg-[#e7f3f7] text-[#357b8c]'}`}><Plane size={18} /></div><div className="min-w-0 flex-1"><div className="flex items-center gap-1.5"><p className="truncate text-[9px] font-bold text-slate-700">{drone.name}</p><span className="rounded-full bg-[#b7f5ea] px-1.5 py-0.5 text-[6px] font-bold text-[#08786e]">Siap</span></div><p className="mt-1 text-[7px] text-slate-400">{drone.code} · Kapasitas muatan maks. {drone.capacityKg} kg</p><div className="mt-2 flex gap-3 text-[7px] text-slate-500"><span className="flex items-center gap-1"><BatteryCharging size={10} className="text-[#08786e]" /> {drone.battery}%</span><span className="flex items-center gap-1"><MapPin size={10} className="text-[#08786e]" /> Maks {drone.rangeKm} km</span></div></div><ChevronRight size={14} className="text-slate-300" /></button>)}</div></section>;
}
