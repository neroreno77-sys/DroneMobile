import { Maximize2, Radio, ScanLine } from 'lucide-react';

const cameraImage = 'https://images.pexels.com/photos/15102264/pexels-photo-15102264.jpeg?auto=compress&cs=tinysrgb&h=650&w=940';

export function FpvCameraOverlay() {
  return <section className="overflow-hidden rounded-xl border border-slate-100 bg-slate-900 shadow-[0_5px_16px_rgba(18,37,43,0.08)]"><div className="relative h-[136px]"><img src={cameraImage} alt="Tampilan kamera FPV drone" className="h-full w-full object-cover opacity-90" /><div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,.08)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.08)_1px,transparent_1px)] bg-[size:24px_24px]" /><div className="absolute left-3 top-3 flex items-center gap-1 rounded-full bg-[#ef7c67] px-2 py-1 text-[7px] font-bold text-white"><Radio size={9} /> LIVE HD</div><div className="absolute right-3 top-3 flex gap-2 text-white"><ScanLine size={14} /><Maximize2 size={14} /></div><div className="absolute bottom-3 left-3 text-white"><p className="text-[8px] font-medium text-white/75">Kamera FPV A1</p><p className="text-[11px] font-bold">Aerial Route Monitoring</p></div><div className="absolute bottom-3 right-3 rounded-full bg-[#08786e]/90 px-2 py-1 text-[7px] font-bold text-white">AI Landing Zone Locked</div></div></section>;
}
