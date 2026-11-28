import fs from 'node:fs';
import path from 'node:path';
import { describe, it, expect } from 'vitest';

describe('Admin Panel Mobile Responsiveness', () => {
  it('AdminLayout delegates to AdminShell with mobile drawer toggle and sticky header', () => {
    const layoutSrc = fs.readFileSync(
      path.resolve(process.cwd(), 'src/app/admin/layout.tsx'),
      'utf-8'
    );
    const shellSrc = fs.readFileSync(
      path.resolve(process.cwd(), 'src/components/admin/AdminShell.tsx'),
      'utf-8'
    );

    expect(layoutSrc).toContain('AdminShell');
    expect(shellSrc).toContain('sticky top-0');
    expect(shellSrc).toContain('overflow-y-auto');
    expect(shellSrc).toContain('md:hidden');
    expect(shellSrc).toContain('hidden md:flex');
    expect(shellSrc).toContain('fixed inset-0 z-50');
    expect(shellSrc).toContain('inert={!isMobileMenuOpen}');
    expect(shellSrc).not.toContain('aria-hidden={!isMobileMenuOpen}');
    expect(shellSrc).toContain('translate-x-0');
    expect(shellSrc).toContain('-translate-x-full');
    expect(shellSrc).toContain('motion-reduce:transition-none');
  });

  it('Admin dashboard, LeadTable, and InventoryTable provide mobile card layouts alongside desktop tables', () => {
    const dashboardSrc = fs.readFileSync(
      path.resolve(process.cwd(), 'src/app/admin/page.tsx'),
      'utf-8'
    );
    const leadTableSrc = fs.readFileSync(
      path.resolve(process.cwd(), 'src/components/admin/LeadTable.tsx'),
      'utf-8'
    );
    const inventoryTableSrc = fs.readFileSync(
      path.resolve(process.cwd(), 'src/components/admin/InventoryTable.tsx'),
      'utf-8'
    );

    for (const src of [dashboardSrc, leadTableSrc, inventoryTableSrc]) {
      expect(src).toContain('md:hidden');
      expect(src).toContain('hidden md:block');
    }
  });

  it('AdminCarsList and SettingsForm adapt action buttons and footers for narrow mobile screens', () => {
    const carsListSrc = fs.readFileSync(
      path.resolve(process.cwd(), 'src/components/admin/AdminCarsList.tsx'),
      'utf-8'
    );
    const settingsSrc = fs.readFileSync(
      path.resolve(process.cwd(), 'src/components/admin/SettingsForm.tsx'),
      'utf-8'
    );

    expect(carsListSrc).toContain('flex-wrap');
    expect(settingsSrc).toContain('w-full sm:w-auto');
  });
});

