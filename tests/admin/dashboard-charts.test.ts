import fs from 'node:fs';
import path from 'node:path';
import { describe, it, expect } from 'vitest';

describe('Admin Dashboard Analytics & Charts', () => {
  it('buildDashboardAnalytics computes type breakdown, status funnel, and 7-day activity without NaN', async () => {
    const { buildDashboardAnalytics } = await import('@/lib/dashboard-analytics');

    const now = new Date('2026-11-30T12:00:00Z');
    const leads = [
      { type: 'TEST_DRIVE', status: 'NEW', createdAt: new Date('2026-11-30T10:00:00Z') },
      { type: 'TEST_DRIVE', status: 'DEAL_WON', createdAt: new Date('2026-11-29T10:00:00Z') },
      { type: 'CAR_RESERVE', status: 'CONTACTED', createdAt: new Date('2026-11-28T10:00:00Z') },
      { type: 'SERVICE', status: 'SCHEDULED', createdAt: new Date('2026-11-24T10:00:00Z') },
    ];

    const result = buildDashboardAnalytics(leads, now);
    expect(result.totalLeads).toBe(4);
    expect(result.typeBreakdown.find((t) => t.key === 'TEST_DRIVE')?.count).toBe(2);
    expect(result.typeBreakdown.find((t) => t.key === 'TEST_DRIVE')?.percent).toBe(50);
    expect(result.typeBreakdown.find((t) => t.key === 'CAR_RESERVE')?.count).toBe(1);
    expect(result.dailyActivity).toHaveLength(7);
    expect(result.dailyActivity[6].count).toBe(1); // 2026-11-30

    const empty = buildDashboardAnalytics([], now);
    expect(empty.totalLeads).toBe(0);
    expect(empty.typeBreakdown.every((t) => t.percent === 0)).toBe(true);
    expect(empty.dailyActivity).toHaveLength(7);
  });

  it('AdminDashboardPage integrates DashboardCharts component', () => {
    const pageSrc = fs.readFileSync(
      path.resolve(process.cwd(), 'src/app/admin/page.tsx'),
      'utf-8'
    );
    expect(pageSrc).toContain('DashboardCharts');
    expect(pageSrc).toContain('buildDashboardAnalytics');
  });
});

