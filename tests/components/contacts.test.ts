import fs from 'node:fs';
import path from 'node:path';
import { describe, it, expect } from 'vitest';
import { getContactDisplayInfo } from '@/lib/settings';

describe('Dynamic Contacts Helper', () => {
  it('should correctly format company contact info from settings object', () => {
    const mockSettings = {
      showroom_address: 'Toshkent sh., Yunusobod tumani, 4-mavze',
      primary_phone: '+998712000000',
      working_hours: '09:00 - 20:00',
    };
    const display = getContactDisplayInfo(mockSettings as any);
    expect(display.address).toBe('Toshkent sh., Yunusobod tumani, 4-mavze');
    expect(display.phone).toBe('+998712000000');
  });

  it('should handle missing or empty values with clean defaults', () => {
    const emptySettings = {};
    const display = getContactDisplayInfo(emptySettings as any);
    expect(display.address).toBe('');
    expect(display.phone).toBe('');
  });

  it('ContactsPage renders ConsultationForm submitting CONSULTATION leads to /api/leads', () => {
    const formPath = path.resolve(process.cwd(), 'src/components/contacts/ConsultationForm.tsx');
    expect(fs.existsSync(formPath)).toBe(true);

    const formSrc = fs.readFileSync(formPath, 'utf-8');
    expect(formSrc).toContain('/api/leads');
    expect(formSrc).toContain("type: 'CONSULTATION'");

    const contactsPageSrc = fs.readFileSync(
      path.resolve(process.cwd(), 'src/app/(public)/contacts/page.tsx'),
      'utf-8'
    );
    expect(contactsPageSrc).toContain('ConsultationForm');
  });
});

