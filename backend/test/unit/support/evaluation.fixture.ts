import type { ActivityInput } from '../../../src/projects/domain/evm/evaluate-activity.js';

export const CUTOFF = new Date('2026-12-16');

export const API_ACTIVITY: ActivityInput = {
  id: 'activity-2',
  name: 'API de proyectos',
  bac: 10000,
  startDate: new Date('2026-11-16'),
  endDate: new Date('2027-01-15'),
  percentComplete: 40,
  actualCost: 6000,
  lastUpdateId: 'update-2',
  lastUpdatedAt: new Date('2026-12-14T15:30:00.000Z'),
};

export const ACTIVITIES: ActivityInput[] = [
  {
    id: 'activity-1',
    name: 'Levantamiento',
    bac: 2000,
    startDate: new Date('2026-11-02'),
    endDate: new Date('2026-11-30'),
    percentComplete: 100,
    actualCost: 1800,
    lastUpdateId: 'update-1',
    lastUpdatedAt: new Date('2026-11-30T10:00:00.000Z'),
  },
  API_ACTIVITY,
  {
    id: 'activity-3',
    name: 'App móvil',
    bac: 8000,
    startDate: new Date('2026-12-07'),
    endDate: new Date('2027-01-21'),
    percentComplete: 0,
    actualCost: 500,
    lastUpdateId: 'update-3',
    lastUpdatedAt: new Date('2026-12-10T09:00:00.000Z'),
  },
  {
    id: 'activity-4',
    name: 'Pruebas',
    bac: 4000,
    startDate: new Date('2027-01-04'),
    endDate: new Date('2027-01-30'),
    percentComplete: 0,
    actualCost: 0,
    lastUpdateId: 'update-4',
    lastUpdatedAt: new Date('2026-11-05T09:00:00.000Z'),
  },
];
