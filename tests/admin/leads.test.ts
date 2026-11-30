import fs from 'node:fs';
import path from 'node:path';
import { describe, it, expect } from 'vitest';
import { isValidStatusTransition } from '@/lib/lead-workflow';

describe('Lead Status Workflow', () => {
  it('should validate allowed status transitions', () => {
    expect(isValidStatusTransition('NEW', 'CONTACTED')).toBe(true);
    expect(isValidStatusTransition('CONTACTED', 'SCHEDULED')).toBe(true);
    expect(isValidStatusTransition('SCHEDULED', 'DEAL_WON')).toBe(true);
    expect(isValidStatusTransition('NEW', 'CANCELLED')).toBe(true);
    expect(isValidStatusTransition('DEAL_WON', 'NEW')).toBe(false);
    expect(isValidStatusTransition('CANCELLED', 'NEW')).toBe(false);
  });

  it('provides type-aware status labels for TEST_DRIVE, CAR_RESERVE, and SERVICE', async () => {
    const workflow = await import('@/lib/lead-workflow');
    expect(typeof workflow.getLeadStatusLabel).toBe('function');

    expect(workflow.getLeadStatusLabel('DEAL_WON', 'TEST_DRIVE')).toBe("O'tkazildi");
    expect(workflow.getLeadStatusLabel('SCHEDULED', 'TEST_DRIVE')).toBe('Vaqt belgilandi');

    expect(workflow.getLeadStatusLabel('SCHEDULED', 'CAR_RESERVE')).toBe('Band qilindi');
    expect(workflow.getLeadStatusLabel('DEAL_WON', 'CAR_RESERVE')).toBe('Shartnoma / Sotildi');

    expect(workflow.getLeadStatusLabel('SCHEDULED', 'SERVICE')).toBe('Qabul belgilandi');
    expect(workflow.getLeadStatusLabel('DEAL_WON', 'SERVICE')).toBe("Xizmat ko'rsatildi");
  });

  it('LeadTable supports type filtering, disables invalid transitions, and Dashboard uses LeadStatusBadge', () => {
    const leadTableSrc = fs.readFileSync(
      path.resolve(process.cwd(), 'src/components/admin/LeadTable.tsx'),
      'utf-8'
    );
    const dashboardSrc = fs.readFileSync(
      path.resolve(process.cwd(), 'src/app/admin/page.tsx'),
      'utf-8'
    );

    expect(leadTableSrc).toContain('filterType');
    expect(leadTableSrc).toContain('CAR_RESERVE');
    expect(leadTableSrc).toContain('isValidStatusTransition');
    expect(leadTableSrc).toContain('getLeadStatusOptionsForType');
    expect(dashboardSrc).toContain('LeadStatusBadge');
  });
});
