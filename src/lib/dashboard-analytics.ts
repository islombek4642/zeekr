import { getLeadTypeLabel, getLeadStatusLabel, LEAD_STATUS_ORDER } from './lead-workflow';

export interface LeadStatInput {
  type: string;
  status: string;
  createdAt: Date | string;
}

export interface TypeBreakdownItem {
  key: string;
  label: string;
  count: number;
  percent: number;
  colorHex: string;
  dotClass: string;
}

export interface StatusFunnelItem {
  key: string;
  label: string;
  count: number;
  percent: number;
  barClass: string;
}

export interface DailyActivityItem {
  dateKey: string;
  label: string;
  count: number;
}

export interface DashboardAnalytics {
  totalLeads: number;
  typeBreakdown: TypeBreakdownItem[];
  statusFunnel: StatusFunnelItem[];
  dailyActivity: DailyActivityItem[];
  maxDailyCount: number;
}

const LEAD_TYPE_META: Array<{ key: string; colorHex: string; dotClass: string }> = [
  { key: 'TEST_DRIVE', colorHex: '#0284c7', dotClass: 'bg-sky-600' },
  { key: 'CAR_RESERVE', colorHex: '#059669', dotClass: 'bg-emerald-600' },
  { key: 'SERVICE', colorHex: '#6366f1', dotClass: 'bg-indigo-500' },
  { key: 'CONSULTATION', colorHex: '#f59e0b', dotClass: 'bg-amber-500' },
];

const STATUS_BAR_CLASS: Record<string, string> = {
  NEW: 'bg-amber-500',
  CONTACTED: 'bg-sky-500',
  SCHEDULED: 'bg-indigo-500',
  DEAL_WON: 'bg-emerald-500',
  CANCELLED: 'bg-rose-400',
};

const UZ_MONTHS_SHORT = [
  'yan',
  'fev',
  'mar',
  'apr',
  'may',
  'iyn',
  'iyl',
  'avg',
  'sen',
  'okt',
  'noy',
  'dek',
];

function toUtcDateKey(date: Date): string {
  return date.toISOString().slice(0, 10);
}

export function buildDashboardAnalytics(
  leads: LeadStatInput[],
  referenceDate: Date = new Date()
): DashboardAnalytics {
  const totalLeads = leads.length;

  const typeCounts: Record<string, number> = {};
  const statusCounts: Record<string, number> = {};
  const dailyCounts: Record<string, number> = {};

  for (const lead of leads) {
    const typeKey = lead.type || 'CONSULTATION';
    typeCounts[typeKey] = (typeCounts[typeKey] || 0) + 1;

    const statusKey = lead.status || 'NEW';
    statusCounts[statusKey] = (statusCounts[statusKey] || 0) + 1;

    const d = lead.createdAt instanceof Date ? lead.createdAt : new Date(lead.createdAt);
    if (!Number.isNaN(d.getTime())) {
      const key = toUtcDateKey(d);
      dailyCounts[key] = (dailyCounts[key] || 0) + 1;
    }
  }

  const typeBreakdown: TypeBreakdownItem[] = LEAD_TYPE_META.map((meta) => {
    const count = typeCounts[meta.key] || 0;
    const percent = totalLeads > 0 ? Math.round((count / totalLeads) * 100) : 0;
    return {
      key: meta.key,
      label: getLeadTypeLabel(meta.key),
      count,
      percent,
      colorHex: meta.colorHex,
      dotClass: meta.dotClass,
    };
  });

  const statusFunnel: StatusFunnelItem[] = LEAD_STATUS_ORDER.map((statusKey) => {
    const count = statusCounts[statusKey] || 0;
    const percent = totalLeads > 0 ? Math.round((count / totalLeads) * 100) : 0;
    return {
      key: statusKey,
      label: getLeadStatusLabel(statusKey),
      count,
      percent,
      barClass: STATUS_BAR_CLASS[statusKey] || 'bg-slate-400',
    };
  });

  const dailyActivity: DailyActivityItem[] = [];
  for (let offset = 6; offset >= 0; offset--) {
    const day = new Date(
      Date.UTC(
        referenceDate.getUTCFullYear(),
        referenceDate.getUTCMonth(),
        referenceDate.getUTCDate() - offset
      )
    );
    const dateKey = toUtcDateKey(day);
    const label = `${String(day.getUTCDate()).padStart(2, '0')} ${UZ_MONTHS_SHORT[day.getUTCMonth()]}`;
    dailyActivity.push({
      dateKey,
      label,
      count: dailyCounts[dateKey] || 0,
    });
  }

  const maxDailyCount = dailyActivity.reduce((max, item) => Math.max(max, item.count), 0);

  return {
    totalLeads,
    typeBreakdown,
    statusFunnel,
    dailyActivity,
    maxDailyCount,
  };
}

