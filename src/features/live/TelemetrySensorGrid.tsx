import { ArrowDownToLine, BatteryCharging, CircleAlert, Cpu, Gauge, MapPin, Thermometer } from 'lucide-react';
import type { TelemetryData } from '@/types/drone';

interface TelemetrySensorGridProps { telemetry: TelemetryData }

export function TelemetrySensorGrid({ telemetry }: TelemetrySensorGridProps) {
  const sensorItems = [
    { label: 'Suhu Box Obat (DS18B20)', value: `${telemetry.temperature.toFixed(1)}°C`, note: 'Aman', icon: Thermometer, tone: 'text-[#08786e]' },
    { label: 'Ketinggian', value: `${telemetry.altitude} m`, note: 'Stabil', icon: ArrowDownToLine, tone: 'text-[#367d8b]' },
    { label: 'Kecepatan', value: `${telemetry.speed.toFixed(1)} km/s`, note: 'Normal', icon: Gauge, tone: 'text-[#08786e]' },
    { label: 'Baterai', value: `${telemetry.battery}%`, note: 'Baik', icon: BatteryCharging, tone: 'text-[#4a9c72]' },
  ];
  const obstacles = Object.entries(telemetry.obstacle);
  return <div className="space-y-3"><div className="grid grid-cols-2 gap-2">{sensorItems.map(({ label, value, note, icon: Icon, tone }) => <div key={label} className="rounded-xl border border-slate-100 bg-white p-3"><div className="flex items-start justify-between"><Icon size={14} className={tone} /><span className="rounded-full bg-[#dcfaf5] px-1.5 py-0.5 text-[6px] font-bold text-[#08786e]">{note}</span></div><p className="mt-2 text-[7px] text-slate-400">{label}</p><p className="mt-1 text-[13px] font-bold text-slate-700">{value}</p></div>)}</div><div className="rounded-xl border border-slate-100 bg-white p-3"><div className="mb-3 flex items-center justify-between"><div className="flex items-center gap-2"><Cpu size={14} className="text-[#08786e]" /><p className="text-[10px] font-bold text-slate-700">Sensor Obstacle</p></div><span className="text-[7px] font-bold text-[#08786e]">4 / 4 Aktif</span></div><div className="grid grid-cols-2 gap-2">{obstacles.map(([direction, status]) => <div key={direction} className="flex items-center justify-between rounded-lg bg-[#f6f8f9] px-2 py-2"><span className="text-[8px] capitalize text-slate-500">{direction}</span><span className={`rounded-full px-1.5 py-0.5 text-[6px] font-bold ${status === 'Aman' ? 'bg-[#b7f5ea] text-[#08786e]' : 'bg-[#fff0dc] text-[#ca741f]'}`}>{status}</span></div>)}</div></div><div className="flex items-center gap-2 rounded-xl bg-[#f0fdfa] px-3 py-2.5 text-[8px] text-[#08786e]"><MapPin size={13} /> GPS {telemetry.gps.latitude.toFixed(4)}°, {telemetry.gps.longitude.toFixed(4)}° <span className="ml-auto font-bold">Realtime</span></div><div className="flex items-center gap-2 rounded-xl border border-[#b7f5ea] bg-[#f8fffd] px-3 py-2.5 text-[8px] text-slate-600"><CircleAlert size={13} className="text-[#08786e]" /> Fase penerbangan: <strong className="text-[#08786e]">{telemetry.flightPhase}</strong></div></div>;
}
