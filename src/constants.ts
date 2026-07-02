/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export const DASHBOARD_STATS = {
  dataDate: "26-29 أبريل",
  contractsCount: 142,
  contractsValue: 7048, // Million
  completedValue: 4665, // Million
  billedValue: 4150, // Million
  actualProgress: 66.2,
  plannedProgress: 69.6,
  spi: 0.95,
  projectStates: {
    regular: 58,
    delayed: 41,
    completed: 21,
    ahead: 17,
    failed: 5,
    stalled: 5,
  },
  invoices: {
    total: 1674,
    underReview: 42,
    approved: 1631,
  },
  risks: {
    medium: 192,
    low: 83,
    high: 39,
  },
  safeHours: 33.1, // Million
  quality: {
    closed: 120, // 68%
    underAction: 57, // 32%
  },
  consultant: {
    evaluation: 68,
    detailedItems: 81,
    overall: 78,
    financial: 80,
  }
};

export type ProjectStatus = 'regular' | 'delayed' | 'completed' | 'ahead' | 'failed' | 'stalled';

export const STATUS_COLORS: Record<ProjectStatus, string> = {
  regular: 'bg-brand-light text-white',
  delayed: 'bg-orange-500 text-white',
  completed: 'bg-brand-dark text-white',
  ahead: 'bg-blue-500 text-white',
  failed: 'bg-red-500 text-white',
  stalled: 'bg-red-700 text-white',
};

export const STATUS_LABELS: Record<ProjectStatus, string> = {
  regular: 'منتظم',
  delayed: 'متأخر',
  completed: 'منجز',
  ahead: 'متقدم',
  failed: 'متعثر',
  stalled: 'متوقف',
};
