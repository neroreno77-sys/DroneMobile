import { Mic2 } from 'lucide-react';
import { useState } from 'react';

export function IntercomButton() {
  const [active, setActive] = useState(false);
  return <button type="button" onClick={() => setActive((current) => !current)} className={`flex w-full items-center justify-center gap-2 rounded-lg py-3 text-[10px] font-bold transition ${active ? 'bg-[#ef7c67] text-white' : 'bg-[#08786e] text-white'}`}><Mic2 size={14} /> {active ? 'Interkom Aktif · Bicara Sekarang' : 'Interkom Suara 2 Arah'}</button>;
}
