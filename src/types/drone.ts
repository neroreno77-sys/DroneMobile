export type UserRole = 'operator' | 'admin';

export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  facility: string;
  role: UserRole;
}

export type PlatformType = 'VTOL' | 'Heavy-Lift X8';
export type DroneStatus = 'Siap' | 'Dalam Misi' | 'Pengisian';

export interface DronePlatform {
  id: string;
  name: string;
  code: string;
  type: PlatformType;
  capacityKg: number;
  battery: number;
  rangeKm: number;
  status: DroneStatus;
  color: 'teal' | 'blue';
}

export type MissionStatus = 'Terjadwal' | 'Dalam Perjalanan' | 'Selesai' | 'Dibatalkan';

export interface GeoCoordinates {
  latitude: number;
  longitude: number;
}

export interface MissionOrder {
  id: string;
  createdAt: string;
  origin: string;
  destination: string;
  destinationShort: string;
  destinationCoordinates: GeoCoordinates;
  cargo: string;
  weightKg: number;
  platformId: string;
  platformName: string;
  eta: string;
  status: MissionStatus;
  temperature: number;
  distanceKm: number;
  recipient: string;
  notes?: string;
}

export type ObstacleStatus = 'Aman' | 'Waspada';

export interface TelemetryData {
  temperature: number;
  obstacle: {
    depan: ObstacleStatus;
    belakang: ObstacleStatus;
    kiri: ObstacleStatus;
    kanan: ObstacleStatus;
  };
  gps: {
    latitude: number;
    longitude: number;
  };
  flightPhase: 'Terbang Otonom' | 'Pendekatan' | 'Mendarat' | 'Siap';
  winchProgress: number;
  altitude: number;
  speed: number;
  battery: number;
  updatedAt: string;
}

export interface HandoverProof {
  missionId: string;
  recipientName: string;
  capturedAt: string;
  verified: boolean;
  note: string;
}
