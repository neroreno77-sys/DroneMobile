import { CheckCircle2, Plane, Truck } from 'lucide-react';
import type { DronePlatform } from '@/types/drone';

interface PlatformRecommenderProps {
  fleet: DronePlatform[];
  weight: number;
  selectedId: string;
  onSelect: (id: string) => void;
}

export function PlatformRecommender({ fleet, weight, selectedId, onSelect }: PlatformRecommenderProps) {
  return <section><div className="mb-2 flex items-center justify-between"><h2 className="text-[11px] font-bold text-slate-800">Rekomendasi Armada Otomatis</h2><span className="rounded-full bg-[#dcfaf5] px-2 py-1 text-[7px] font-bold text-[#08786e]">Auto-Select</span></div><div className="space-y-2">{fleet.map((drone) => { const recommended = weight <= 1.5 ? drone.type === 'VTOL' : drone.type === 'Heavy-Lift X8'; const selected = selectedId === drone.id; return <button type="button" key={drone.id} onClick={() => onSelect(drone.id)} className={`flex w-full items-center gap-3 rounded-xl border p-3 text-left transition ${selected ? 'border-[#47bbae] bg-[#f0fdfa]' : 'border-slate-100 bg-white'}`}><div className={`flex h-8 w-8 items-center justify-center rounded-lg ${drone.type === 'VTOL' ? 'bg-[#d9f9f1] text-[#08786e]' : 'bg-[#e8f3f6] text-[#367d8b]'}`}>{drone.type === 'VTOL' ? <Plane size={16} /> : <Truck size={16} />}</div><div className="min-w-0 flex-1"><p className="text-[9px] font-bold text-slate-700">{drone.name}</p><p className="mt-1 text-[7px] text-slate-400">Kapasitas ≤ {drone.capacityKg} kg · Jangkauan {drone.rangeKm} km</p></div>{recommended && <span className="rounded-full bg-[#b7f5ea] px-1.5 py-0.5 text-[6px] font-bold text-[#08786e]">Rekomendasi</span>}{selected && <CheckCircle2 size={15} className="text-[#08786e]" fill="#b7f5ea" />}</button>; })}</div></section>;
}
