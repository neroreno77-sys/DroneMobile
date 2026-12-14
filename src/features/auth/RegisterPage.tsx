import { ArrowRight, Building2, LockKeyhole, Mail, Phone, ShieldCheck, UserRound } from 'lucide-react';
import { useState } from 'react';
import { useApp } from '@/context/AppContext';

export function RegisterPage() {
  const { register, setAuthMode } = useApp();
  const [form, setForm] = useState({ name: '', facility: '', phone: '', email: '', password: '' });
  const update = (key: keyof typeof form, value: string) => setForm((current) => ({ ...current, [key]: value }));
  return (
    <main className="min-h-screen bg-[#faf9ff] px-4 pb-8 pt-4">
      <div className="mb-5 flex items-center gap-2"><div className="flex h-8 w-8 items-center justify-center rounded-[10px] bg-[#b7f5ea] text-[#08786e]"><ShieldCheck size={18} /></div><div><p className="text-[11px] font-bold text-slate-800">AeroMed Logistik</p><p className="text-[8px] text-slate-400">Sistem Logistik Medis Otonom</p></div><span className="ml-auto rounded-full bg-[#b7f5ea] px-2 py-1 text-[7px] font-bold text-[#08786e]">Registrasi</span></div>
      <div className="mb-5"><p className="text-[9px] text-slate-500">Selamat datang di</p><h1 className="text-[18px] font-bold tracking-[-0.03em] text-slate-800">Buat Akun Baru</h1><p className="mt-1 text-[9px] text-slate-400">Daftarkan identitas Anda untuk mengakses layanan pengiriman logistik medis otonom.</p></div>
      <form onSubmit={(event) => { event.preventDefault(); register(form.name, form.email, form.phone, form.facility); }} className="space-y-3 rounded-xl border border-slate-100 bg-white p-4 shadow-[0_6px_18px_rgba(28,64,72,0.05)]">
        <p className="text-[10px] font-bold text-slate-800">Profil Pengguna</p>
        {([['name', 'Nama Lengkap', 'Contoh: dr. Budi Santoso', UserRound], ['facility', 'Nama Fasilitas Kesehatan / Posko', 'Contoh: Puskesmas Kec. Sukamaju', Building2], ['phone', 'Nomor HP', '0812-3456-7890', Phone], ['email', 'Email', 'nama@instansi.go.id', Mail]] as const).map(([key, label, placeholder, Icon]) => <label key={key} className="block"><span className="mb-1 block text-[8px] font-semibold text-slate-600">{label}</span><span className="flex items-center gap-2 rounded-lg border border-slate-200 px-3 py-2.5"><Icon size={12} className="text-slate-400" /><input required value={form[key]} onChange={(event) => update(key, event.target.value)} placeholder={placeholder} className="w-full bg-transparent text-[9px] outline-none placeholder:text-slate-300" /></span></label>)}
        <label className="block"><span className="mb-1 block text-[8px] font-semibold text-slate-600">Kata Sandi</span><span className="flex items-center gap-2 rounded-lg border border-slate-200 px-3 py-2.5"><LockKeyhole size={12} className="text-slate-400" /><input required minLength={6} type="password" value={form.password} onChange={(event) => update('password', event.target.value)} placeholder="Minimal 8 karakter" className="w-full bg-transparent text-[9px] outline-none placeholder:text-slate-300" /></span></label>
        <button type="submit" className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#08786e] py-3 text-[10px] font-bold text-white">Buat Akun <ArrowRight size={13} /></button>
      </form>
      <p className="mt-5 text-center text-[9px] text-slate-400">Sudah memiliki akun? <button type="button" onClick={() => setAuthMode('login')} className="font-bold text-[#08786e]">Masuk di sini</button></p>
    </main>
  );
}
