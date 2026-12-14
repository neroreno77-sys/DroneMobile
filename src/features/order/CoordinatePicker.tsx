import { Crosshair, MapPin, Navigation, Share2 } from 'lucide-react';
import { useState } from 'react';
import type { GeoCoordinates } from '@/types/drone';

export type Coordinates = GeoCoordinates;

interface CoordinatePickerProps {
  destination: string;
  coordinates: Coordinates;
  onChange: (value: string) => void;
  onCoordinatesChange: (coordinates: Coordinates) => void;
}

const formatCoordinate = (value: number, positive: string, negative: string): string => `${Math.abs(value).toFixed(4)}° ${value >= 0 ? positive : negative}`;

export function CoordinatePicker({ destination, coordinates, onChange, onCoordinatesChange }: CoordinatePickerProps) {
  const [isLocating, setIsLocating] = useState(false);
  const [shareStatus, setShareStatus] = useState<string | null>(null);

  const shareCoordinates = async (location: Coordinates) => {
    const locationText = `Lokasi tujuan pengiriman AeroMed: https://www.google.com/maps?q=${location.latitude},${location.longitude}`;
    try {
      if (typeof navigator.share === 'function') {
        await navigator.share({ title: 'Lokasi tujuan AeroMed', text: locationText });
        setShareStatus('Lokasi siap dibagikan melalui WhatsApp atau aplikasi lain.');
        return;
      }
      if (navigator.clipboard) {
        await navigator.clipboard.writeText(locationText);
        setShareStatus('Tautan lokasi disalin. Tempelkan ke WhatsApp.');
        return;
      }
      setShareStatus('Berbagi lokasi belum tersedia di perangkat ini.');
    } catch {
      setShareStatus('Berbagi lokasi dibatalkan.');
    }
  };

  const requestLocation = (afterLocate?: (location: Coordinates) => void) => {
    if (!navigator.geolocation) {
      setShareStatus('Lokasi perangkat tidak tersedia.');
      return;
    }
    setIsLocating(true);
    setShareStatus(null);
    navigator.geolocation.getCurrentPosition(
      (position) => {
        const nextCoordinates = { latitude: position.coords.latitude, longitude: position.coords.longitude };
        onCoordinatesChange(nextCoordinates);
        setIsLocating(false);
        if (afterLocate) void afterLocate(nextCoordinates);
        else setShareStatus('Pin diperbarui dari lokasi perangkat.');
      },
      () => {
        setIsLocating(false);
        setShareStatus('Izin lokasi belum diberikan atau lokasi tidak ditemukan.');
      },
      { enableHighAccuracy: true, timeout: 10000, maximumAge: 0 },
    );
  };

  return <div className="overflow-hidden rounded-xl border border-slate-100 bg-white shadow-[0_4px_14px_rgba(30,55,70,0.035)]"><div className="relative h-[132px] bg-[#d5e4db]"><div className="absolute inset-0 opacity-75" style={{ backgroundImage: 'linear-gradient(28deg, transparent 48%, #f4f0d8 49%, #f4f0d8 51%, transparent 52%), linear-gradient(110deg, transparent 44%, #b8d2c2 45%, #b8d2c2 47%, transparent 48%), radial-gradient(circle at 22% 30%, #a1c5a5 0 14%, transparent 15%), radial-gradient(circle at 72% 70%, #9bc0a3 0 18%, transparent 19%)' }} /><div className="absolute left-[58%] top-[45%] flex h-8 w-8 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-white bg-[#08786e] text-white shadow-lg"><MapPin size={15} fill="currentColor" /></div><div className="absolute left-3 right-3 top-3 flex items-center justify-between gap-2"><span className="rounded-full bg-white/90 px-2 py-1 text-[7px] font-bold text-slate-600"><Navigation size={9} className="mr-1 inline text-[#08786e]" /> Pilih Titik Sharelok Tujuan</span><button type="button" onClick={() => requestLocation((location) => shareCoordinates(location))} disabled={isLocating} className="flex shrink-0 items-center gap-1 rounded-full bg-[#08786e] px-2 py-1 text-[7px] font-bold text-white disabled:opacity-60"><Share2 size={9} /> {isLocating ? 'Mencari...' : 'Bagikan Lokasi'}</button></div><div className="absolute bottom-3 left-3 right-3 flex items-center justify-between rounded-lg bg-white/95 px-2.5 py-2"><span className="text-[7px] text-slate-500">{formatCoordinate(coordinates.latitude, 'LU', 'LS')}, {formatCoordinate(coordinates.longitude, 'BT', 'BB')}</span><button type="button" onClick={() => requestLocation()} disabled={isLocating} className="text-[7px] font-bold text-[#08786e] disabled:opacity-60"><Crosshair size={10} className="mr-1 inline" /> {isLocating ? 'Mencari...' : 'Gunakan Lokasi Saya'}</button></div></div><label className="flex items-center gap-2 border-t border-slate-100 px-3 py-2.5"><MapPin size={13} className="text-[#08786e]" /><input value={destination} onChange={(event) => onChange(event.target.value)} className="w-full text-[9px] font-medium text-slate-700 outline-none" placeholder="Nama tujuan pengiriman" /></label>{shareStatus && <p role="status" className="border-t border-slate-100 px-3 py-2 text-[8px] font-medium text-[#08786e]">{shareStatus}</p>}</div>;
}
