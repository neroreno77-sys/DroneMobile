import { ArrowLeft, ArrowRight, KeyRound, Mail, ShieldCheck } from 'lucide-react';
import { useState } from 'react';
import { useApp } from '@/context/AppContext';

export function ResetPasswordPage() {
  const { resetPassword, setAuthMode } = useApp();
  const [email, setEmail] = useState('');
  return (
    <main className="min-h-screen bg-[#faf9ff] px-4 pb-8 pt-4">
      <button type="button" onClick={() => setAuthMode('login')} className="mb-8 flex items-center gap-1 text-[9px] font-semibold text-slate-500"><ArrowLeft size={14} /> Kembali</button>
      <div className="mb-10 flex items-center gap-2"><div className="flex h-8 w-8 items-center justify-center rounded-[10px] bg-[#b7f5ea] text-[#08786e]"><ShieldCheck size={18} /></div><div><p className="text-[11px] font-bold text-slate-800">AeroMed Logistik</p><p className="text-[8px] text-slate-400">Pemulihan Akun</p></div></div>
      <div className="mb-7"><div className="mb-3 flex h-11 w-11 items-center justify-center rounded-2xl bg-[#b7f5ea] text-[#08786e]"><KeyRound size={21} /></div><h1 className="text-[20px] font-bold tracking-[-0.04em] text-slate-800">Reset Kata Sandi</h1><p className="mt-2 text-[10px] leading-4 text-slate-500">Masukkan email terdaftar atau nomor HP Anda untuk menerima kode verifikasi.</p></div>
      <form onSubmit={(event) => { event.preventDefault(); resetPassword(email); }} className="rounded-xl border border-slate-100 bg-white p-4 shadow-[0_6px_18px_rgba(28,64,72,0.05)]"><label className="mb-1.5 block text-[9px] font-semibold text-slate-700">Email Terdaftar atau Nomor HP</label><div className="flex items-center gap-2 rounded-lg border border-slate-200 px-3 py-2.5"><Mail size={13} className="text-slate-400" /><input required value={email} onChange={(event) => setEmail(event.target.value)} placeholder="Email atau 0812xxxx" className="w-full bg-transparent text-[10px] outline-none placeholder:text-slate-300" /></div><button type="submit" className="mt-4 flex w-full items-center justify-center gap-2 rounded-lg bg-[#08786e] py-3 text-[10px] font-bold text-white">Kirim Kode Verifikasi / Tautan Reset <ArrowRight size={13} /></button></form>
    </main>
  );
}
