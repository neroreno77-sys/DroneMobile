import type { ObstacleStatus, TelemetryData } from '@/types/drone';

const obstacleDirections: Array<keyof TelemetryData['obstacle']> = ['depan', 'belakang', 'kiri', 'kanan'];

const clamp = (value: number, minimum: number, maximum: number): number =>
  Math.min(Math.max(value, minimum), maximum);

export const createInitialTelemetry = (): TelemetryData => ({
  temperature: 4.2,
  obstacle: {
    depan: 'Aman',
    belakang: 'Aman',
    kiri: 'Aman',
    kanan: 'Aman',
  },
  gps: {
    latitude: -7.7956,
    longitude: 110.3695,
  },
  flightPhase: 'Terbang Otonom',
  winchProgress: 0,
  altitude: 120,
  speed: 3.2,
  battery: 78,
  updatedAt: new Date().toISOString(),
});

export const simulateTelemetry = (previous: TelemetryData): TelemetryData => {
  const temperatureShift = (Math.random() - 0.5) * 0.18;
  const nextObstacles = obstacleDirections.reduce<TelemetryData['obstacle']>((result, direction) => {
    result[direction] = Math.random() > 0.93 ? 'Waspada' : 'Aman';
    return result;
  }, { ...previous.obstacle });

  const statusValues = Object.values(nextObstacles) as ObstacleStatus[];
  const hasWarning = statusValues.includes('Waspada');
  const nextProgress = clamp(previous.winchProgress, 0, 100);

  return {
    ...previous,
    temperature: Number(clamp(previous.temperature + temperatureShift, 3.8, 4.5).toFixed(1)),
    obstacle: nextObstacles,
    gps: {
      latitude: Number((previous.gps.latitude + (Math.random() - 0.5) * 0.00012).toFixed(6)),
      longitude: Number((previous.gps.longitude + (Math.random() - 0.5) * 0.00012).toFixed(6)),
    },
    altitude: Math.round(clamp(previous.altitude + (Math.random() - 0.5) * 4, 108, 132)),
    speed: Number(clamp(previous.speed + (Math.random() - 0.5) * 0.2, 2.6, 3.8).toFixed(1)),
    battery: Math.round(clamp(previous.battery - 0.03, 15, 100)),
    flightPhase: hasWarning ? 'Pendekatan' : previous.flightPhase,
    winchProgress: nextProgress,
    updatedAt: new Date().toISOString(),
  };
};

export const updateWinchProgress = (telemetry: TelemetryData, amount: number): TelemetryData => ({
  ...telemetry,
  winchProgress: clamp(telemetry.winchProgress + amount, 0, 100),
  flightPhase: amount > 0 ? 'Pendekatan' : telemetry.flightPhase,
  updatedAt: new Date().toISOString(),
});
