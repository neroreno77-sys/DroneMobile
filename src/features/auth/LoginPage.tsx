import { ArrowRight, Eye, LockKeyhole, Mail, ShieldCheck } from 'lucide-react';
import { useState } from 'react';
import { useApp } from '@/context/AppContext';

export function LoginPage() {
  const { login, setAuthMode } = useApp();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  return (
    <main className="flex min-h-screen flex-col bg-[#faf9ff] px-4 pb-8 pt-14">
      <div className="mb-12 flex items-center gap-2 text-[#0b776d]"><div className="flex h-8 w-8 items-center justify-center rounded-[10px] bg-[#0b776d] text-white"><ShieldCheck size={18} /></div><div><p className="text-[11px] font-bold text-slate-800">AeroMed Logistik</p><p className="text-[8px] text-slate-400">Sistem Logistik Medis Otonom</p></div></div>
      <div className="mb-7"><p className="mb-2 text-[23px] font-bold tracking-[-0.04em] text-slate-800">Selamat Datang</p><p className="max-w-[290px] text-[10px] leading-4 text-slate-500">Masuk menggunakan akun tenaga medis atau koordinator lapangan Anda.</p></div>
      <form onSubmit={(event) => { event.preventDefault(); login(email, password); }} className="rounded-xl border border-slate-100 bg-white p-4 shadow-[0_6px_18px_rgba(28,64,72,0.05)]">
        <label className="mb-1.5 block text-[9px] font-semibold text-slate-700">Email / ID Tenaga Medis</label>
        <div className="mb-4 flex items-center gap-2 rounded-lg border border-slate-200 px-3 py-2.5"><Mail size={13} className="text-slate-400" /><input required value={email} onChange={(event) => setEmail(event.target.value)} placeholder="nama@rumahsakit.id atau ID-0842" className="w-full bg-transparent text-[10px] outline-none placeholder:text-slate-300" /></div>
        <label className="mb-1.5 block text-[9px] font-semibold text-slate-700">Kata Sandi</label>
        <div className="flex items-center gap-2 rounded-lg border border-slate-200 px-3 py-2.5"><LockKeyhole size={13} className="text-slate-400" /><input required type="password" value={password} onChange={(event) => setPassword(event.target.value)} placeholder="Masukkan kata sandi" className="w-full bg-transparent text-[10px] outline-none placeholder:text-slate-300" /><Eye size={13} className="text-slate-400" /></div>
        <button type="button" onClick={() => setAuthMode('reset')} className="mt-3 block w-full text-right text-[9px] font-semibold text-[#08786e]">Lupa Kata Sandi?</button>
        <button type="submit" className="mt-4 flex w-full items-center justify-center gap-2 rounded-lg bg-[#08786e] py-3 text-[10px] font-bold text-white shadow-[0_5px_12px_rgba(8,120,110,0.18)] transition hover:bg-[#05675e]">Masuk <ArrowRight size={13} /></button>
      </form>
      <p className="mt-auto pt-10 text-center text-[9px] text-slate-400">Belum memiliki akun? <button type="button" onClick={() => setAuthMode('register')} className="font-bold text-[#08786e]">Daftar Akun Baru</button></p>
    </main>
  );
}
