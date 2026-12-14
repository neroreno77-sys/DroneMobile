import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { createInitialTelemetry, simulateTelemetry, updateWinchProgress } from '@/services/droneTelemetryService';
import type { DronePlatform, HandoverProof, MissionOrder, MissionStatus, TelemetryData, User } from '@/types/drone';

interface AppContextValue {
  user: User | null;
  authMode: 'login' | 'register' | 'reset';
  setAuthMode: (mode: 'login' | 'register' | 'reset') => void;
  login: (email: string, password: string) => void;
  register: (name: string, email: string, phone: string, facility: string) => void;
  resetPassword: (email: string) => void;
  logout: () => void;
  activeTab: string;
  setActiveTab: (tab: string) => void;
  fleet: DronePlatform[];
  telemetry: TelemetryData;
  activeMission: MissionOrder | null;
  history: MissionOrder[];
  createOrder: (order: Omit<MissionOrder, 'id' | 'createdAt' | 'status' | 'temperature'>) => void;
  updateMissionStatus: (status: MissionStatus) => void;
  adjustWinch: (amount: number) => void;
  submitHandover: (proof: HandoverProof) => void;
  notice: string | null;
  clearNotice: () => void;
}

const defaultUser: User = {
  id: 'operator-001',
  name: 'dr. Hendry',
  email: 'operator@aeromed.id',
  phone: '0812-3456-7890',
  facility: 'Puskesmas Sukamaju',
  role: 'operator',
};

const defaultFleet: DronePlatform[] = [
  { id: 'vtol-01', name: 'Platform A: VTOL Fixed-Wing', code: 'AM-04', type: 'VTOL', capacityKg: 3.5, battery: 94, rangeKm: 80, status: 'Siap', color: 'teal' },
  { id: 'x8-02', name: 'Platform B: Heavy-Lift X8', code: 'AM-08', type: 'Heavy-Lift X8', capacityKg: 12, battery: 88, rangeKm: 45, status: 'Siap', color: 'blue' },
];

const initialMission: MissionOrder = {
  id: 'AMD-2025-0842',
  createdAt: '12 Jun 2025, 09:40',
  origin: 'Gudang AeroMed, Sleman',
  destination: 'Puskesmas Sukamaju',
  destinationShort: 'Puskesmas Sukamaju',
  destinationCoordinates: { latitude: -7.9428, longitude: 107.6919 },
  cargo: 'Vaksin & Insulin',
  weightKg: 1.2,
  platformId: 'vtol-01',
  platformName: 'Platform A: VTOL',
  eta: '4 mnt',
  status: 'Dalam Perjalanan',
  temperature: 4.2,
  distanceKm: 18.4,
  recipient: 'dr. Budi Santoso',
};

const initialHistory: MissionOrder[] = [
  initialMission,
  { ...initialMission, id: 'AMD-2025-0841', createdAt: '11 Jun 2025, 14:18', destination: 'Klinik Pratama Sehat', destinationShort: 'Klinik Pratama Sehat', status: 'Selesai', cargo: 'Suhu & Insulin', weightKg: 1.1, temperature: 4.3, distanceKm: 12.8 },
  { ...initialMission, id: 'AMD-2025-0835', createdAt: '10 Jun 2025, 08:05', destination: 'Instalasi Farmasi', destinationShort: 'Instalasi Farmasi', status: 'Selesai', cargo: 'Insulin Rantai Dingin', weightKg: 1.8, temperature: 4.5, distanceKm: 9.6 },
];

const readStorage = <T,>(key: string, fallback: T): T => {
  const stored = localStorage.getItem(key);
  if (!stored) return fallback;
  try {
    return JSON.parse(stored) as T;
  } catch {
    return fallback;
  }
};

export const AppContext = createContext<AppContextValue | null>(null);

export function AppProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(() => readStorage<User | null>('aeromed-user', null));
  const [authMode, setAuthMode] = useState<'login' | 'register' | 'reset'>('login');
  const [activeTab, setActiveTab] = useState('dashboard');
  const [fleet] = useState<DronePlatform[]>(defaultFleet);
  const [telemetry, setTelemetry] = useState<TelemetryData>(() => readStorage('aeromed-telemetry', createInitialTelemetry()));
  const [activeMission, setActiveMission] = useState<MissionOrder | null>(() => readStorage<MissionOrder | null>('aeromed-active-mission', initialMission));
  const [history, setHistory] = useState<MissionOrder[]>(() => readStorage('aeromed-history', initialHistory));
  const [notice, setNotice] = useState<string | null>(null);
  const clearNotice = useCallback(() => setNotice(null), []);

  useEffect(() => {
    if (!user) return;
    const interval = window.setInterval(() => setTelemetry((current) => simulateTelemetry(current)), 2400);
    return () => window.clearInterval(interval);
  }, [user]);

  useEffect(() => {
    localStorage.setItem('aeromed-user', JSON.stringify(user));
  }, [user]);
  useEffect(() => localStorage.setItem('aeromed-telemetry', JSON.stringify(telemetry)), [telemetry]);
  useEffect(() => localStorage.setItem('aeromed-active-mission', JSON.stringify(activeMission)), [activeMission]);
  useEffect(() => localStorage.setItem('aeromed-history', JSON.stringify(history)), [history]);

  const login = (email: string) => {
    setUser({ ...defaultUser, email: email || defaultUser.email });
    setActiveTab('dashboard');
    setNotice('Selamat datang kembali di AeroMed Logistik.');
  };

  const register = (name: string, email: string, phone: string, facility: string) => {
    setUser({ ...defaultUser, name: name || defaultUser.name, email, phone, facility });
    setActiveTab('dashboard');
    setNotice('Akun berhasil dibuat. Selamat datang di AeroMed.');
  };

  const resetPassword = (_email: string) => {
    setNotice('Kode verifikasi telah dikirim ke kontak terdaftar.');
    setAuthMode('login');
  };

  const logout = () => {
    setUser(null);
    setAuthMode('login');
    setNotice('Anda telah keluar dari akun.');
  };

  const createOrder = (order: Omit<MissionOrder, 'id' | 'createdAt' | 'status' | 'temperature'>) => {
    const nextOrder: MissionOrder = {
      ...order,
      id: `AMD-${new Date().getFullYear()}-${String(history.length + 843).padStart(4, '0')}`,
      createdAt: new Date().toLocaleString('id-ID', { day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit' }),
      status: 'Terjadwal',
      temperature: 4.2,
    };
    setActiveMission(nextOrder);
    setHistory((current) => [nextOrder, ...current]);
    setActiveTab('live');
    setNotice('Pesanan baru berhasil dibuat dan siap dipantau.');
  };

  const updateMissionStatus = (status: MissionStatus) => {
    setActiveMission((current) => current ? { ...current, status } : current);
    setHistory((current) => current.map((mission) => activeMission && mission.id === activeMission.id ? { ...mission, status } : mission));
  };

  const adjustWinch = (amount: number) => setTelemetry((current) => updateWinchProgress(current, amount));

  const submitHandover = (proof: HandoverProof) => {
    updateMissionStatus('Selesai');
    setNotice(proof.verified ? 'Serah terima berhasil diverifikasi AI.' : 'Bukti serah terima tersimpan untuk ditinjau.');
  };

  const value = useMemo<AppContextValue>(() => ({
    user, authMode, setAuthMode, login, register, resetPassword, logout, activeTab, setActiveTab,
    fleet, telemetry, activeMission, history, createOrder, updateMissionStatus, adjustWinch, submitHandover,
    notice, clearNotice,
  }), [user, authMode, activeTab, fleet, telemetry, activeMission, history, notice, clearNotice]);

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export const useApp = (): AppContextValue => {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp harus digunakan di dalam AppProvider');
  return context;
};
