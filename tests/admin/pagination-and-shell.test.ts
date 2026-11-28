import fs from 'node:fs';
import path from 'node:path';
import { describe, it, expect } from 'vitest';

describe('Admin Pagination & Collapsible Sticky Shell', () => {
  it('paginateItems slices up to 10 items per page and clamps out-of-range pages', async () => {
    const { paginateItems, ADMIN_PAGE_SIZE } = await import('@/lib/pagination');
    expect(ADMIN_PAGE_SIZE).toBe(10);

    const sample = Array.from({ length: 25 }, (_, i) => ({ id: i + 1 }));

    const p1 = paginateItems(sample, 1);
    expect(p1.items).toHaveLength(10);
    expect(p1.items[0].id).toBe(1);
    expect(p1.items[9].id).toBe(10);
    expect(p1.currentPage).toBe(1);
    expect(p1.totalPages).toBe(3);
    expect(p1.startIndex).toBe(1);
    expect(p1.endIndex).toBe(10);

    const p3 = paginateItems(sample, 3);
    expect(p3.items).toHaveLength(5);
    expect(p3.items[0].id).toBe(21);
    expect(p3.items[4].id).toBe(25);
    expect(p3.startIndex).toBe(21);
    expect(p3.endIndex).toBe(25);

    const clampedHigh = paginateItems(sample, 99);
    expect(clampedHigh.currentPage).toBe(3);
    expect(clampedHigh.items).toHaveLength(5);

    const empty = paginateItems([], 1);
    expect(empty.items).toHaveLength(0);
    expect(empty.currentPage).toBe(1);
    expect(empty.totalPages).toBe(1);
  });

  it('AdminLayout, AdminShell and AdminSidebar keep header & sidebar sticky with collapse/expand toggle', () => {
    const shellSrc = fs.readFileSync(
      path.resolve(process.cwd(), 'src/components/admin/AdminShell.tsx'),
      'utf-8'
    );
    const sidebarSrc = fs.readFileSync(
      path.resolve(process.cwd(), 'src/components/admin/AdminSidebar.tsx'),
      'utf-8'
    );

    expect(shellSrc).toContain('sticky top-0');
    expect(shellSrc).toContain('overflow-y-auto');
    expect(sidebarSrc).toContain('sticky top-0');
    expect(sidebarSrc).toContain('isCollapsed');
    expect(sidebarSrc).toContain('w-20');
    expect(sidebarSrc).toContain('w-64');
    expect(sidebarSrc).toContain('aria-expanded');
  });

  it('Admin table/list components integrate Pagination with 10 rows per page', () => {
    const leadTableSrc = fs.readFileSync(
      path.resolve(process.cwd(), 'src/components/admin/LeadTable.tsx'),
      'utf-8'
    );
    const inventoryTableSrc = fs.readFileSync(
      path.resolve(process.cwd(), 'src/components/admin/InventoryTable.tsx'),
      'utf-8'
    );
    const carsPageSrc = fs.readFileSync(
      path.resolve(process.cwd(), 'src/app/admin/cars/page.tsx'),
      'utf-8'
    );

    expect(leadTableSrc).toContain('paginateItems');
    expect(leadTableSrc).toContain('Pagination');
    expect(inventoryTableSrc).toContain('paginateItems');
    expect(inventoryTableSrc).toContain('Pagination');
    expect(carsPageSrc).toContain('AdminCarsList');
  });
});

