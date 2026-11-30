export type LeadStatusType = 'NEW' | 'CONTACTED' | 'SCHEDULED' | 'DEAL_WON' | 'CANCELLED';

export const LEAD_STATUS_ORDER: LeadStatusType[] = [
  'NEW',
  'CONTACTED',
  'SCHEDULED',
  'DEAL_WON',
  'CANCELLED',
];

const ALLOWED_TRANSITIONS: Record<LeadStatusType, LeadStatusType[]> = {
  NEW: ['CONTACTED', 'CANCELLED', 'SCHEDULED'],
  CONTACTED: ['SCHEDULED', 'DEAL_WON', 'CANCELLED'],
  SCHEDULED: ['DEAL_WON', 'CANCELLED', 'CONTACTED'],
  DEAL_WON: [],
  CANCELLED: ['CONTACTED'],
};

export function isValidStatusTransition(current: string, next: string): boolean {
  if (current === next) return true;
  const allowed = ALLOWED_TRANSITIONS[current as LeadStatusType];
  if (!allowed) return false;
  return allowed.includes(next as LeadStatusType);
}

const DEFAULT_STATUS_LABELS: Record<LeadStatusType, string> = {
  NEW: 'Yangi',
  CONTACTED: 'Bog’lanildi',
  SCHEDULED: 'Belgilandi',
  DEAL_WON: 'Shartnoma qilindi',
  CANCELLED: 'Bekor qilindi',
};

const STATUS_LABELS_BY_TYPE: Record<string, Partial<Record<LeadStatusType, string>>> = {
  TEST_DRIVE: {
    SCHEDULED: 'Vaqt belgilandi',
    DEAL_WON: "O'tkazildi",
  },
  CAR_RESERVE: {
    SCHEDULED: 'Band qilindi',
    DEAL_WON: 'Shartnoma / Sotildi',
  },
  SERVICE: {
    SCHEDULED: 'Qabul belgilandi',
    DEAL_WON: "Xizmat ko'rsatildi",
  },
};

export function getLeadStatusLabel(status: string, type?: string): string {
  const key = status as LeadStatusType;
  if (type && STATUS_LABELS_BY_TYPE[type]?.[key]) {
    return STATUS_LABELS_BY_TYPE[type][key] as string;
  }
  return DEFAULT_STATUS_LABELS[key] ?? status;
}

export function getLeadStatusOptionsForType(
  type?: string
): Array<{ value: LeadStatusType; label: string }> {
  return LEAD_STATUS_ORDER.map((value) => ({
    value,
    label: getLeadStatusLabel(value, type),
  }));
}

export const LEAD_TYPE_LABELS: Record<string, string> = {
  TEST_DRIVE: 'Test-drayv',
  CAR_RESERVE: 'Bron qilish',
  SERVICE: 'Servis',
  CONSULTATION: 'Konsultatsiya',
};

export function getLeadTypeLabel(type: string): string {
  return LEAD_TYPE_LABELS[type] ?? 'Konsultatsiya';
}
