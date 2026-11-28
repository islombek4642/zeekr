import fs from 'node:fs';
import path from 'node:path';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, it, expect, vi, afterEach } from 'vitest';
import * as settingsLib from '@/lib/settings';
import * as dataProvider from '@/lib/data-provider';
import * as i18nLib from '@/lib/i18n';

let mockedPathname = '/';

vi.mock('next/navigation', () => ({
  usePathname: () => mockedPathname,
}));

vi.mock('next/link', () => ({
  default: ({
    href,
    children,
    ...props
  }: {
    href: string;
    children: React.ReactNode;
    [key: string]: unknown;
  }) => React.createElement('a', { href, ...props }, children),
}));

import { Footer } from '@/components/layout/Footer';

describe('Homepage in-stock limit, Header active nav & Footer official icons', () => {
  afterEach(() => {
    vi.restoreAllMocks();
    mockedPathname = '/';
  });

  it('requests exactly 3 in-stock vehicles on HomePage', () => {
    const homePageSource = fs.readFileSync(
      path.resolve(process.cwd(), 'src/app/(public)/page.tsx'),
      'utf-8'
    );
    expect(homePageSource).toContain('getInStockVehicles(3)');
    expect(homePageSource).not.toContain('getInStockVehicles(6)');
  });

  it('renders Bosh sahifa link and highlights active route in HeaderNav', async () => {
    const { HeaderNav } = await import('@/components/layout/HeaderNav');
    const labels = {
      home: 'Bosh sahifa',
      models: 'Modellar',
      inventory: 'Mavjud avtomobillar',
      testDrive: 'Test-drayv',
      service: 'Servis va Kafolat',
      contacts: 'Kontaktlar',
    };

    mockedPathname = '/';
    const homeHtml = renderToStaticMarkup(React.createElement(HeaderNav, { labels }));
    expect(homeHtml).toContain('Bosh sahifa');
    expect(homeHtml).toContain('href="/"');
    expect(homeHtml).toContain('aria-current="page"');

    mockedPathname = '/models/zeekr-001';
    const modelHtml = renderToStaticMarkup(React.createElement(HeaderNav, { labels }));
    expect(modelHtml).toContain('href="/models" aria-current="page"');
  });

  it('includes Bosh sahifa link in MobileMenu and locales', () => {
    const mobileMenuSrc = fs.readFileSync(
      path.resolve(process.cwd(), 'src/components/layout/MobileMenu.tsx'),
      'utf-8'
    );
    expect(mobileMenuSrc).toContain("href: '/'");
    expect(mobileMenuSrc).toContain('usePathname');
    expect(mobileMenuSrc).toContain('aria-expanded');
    expect(mobileMenuSrc).toContain('inert={!isOpen}');
    expect(mobileMenuSrc).not.toContain('aria-hidden={!isOpen}');
    expect(mobileMenuSrc).toContain('motion-reduce:transition-none');

    const headerNavSrc = fs.readFileSync(
      path.resolve(process.cwd(), 'src/components/layout/HeaderNav.tsx'),
      'utf-8'
    );
    expect(headerNavSrc).toContain('active:scale-');
    expect(headerNavSrc).toContain('group-hover:scale-x-100');

    const uzLocale = JSON.parse(
      fs.readFileSync(path.resolve(process.cwd(), 'src/locales/uz.json'), 'utf-8')
    );
    const ruLocale = JSON.parse(
      fs.readFileSync(path.resolve(process.cwd(), 'src/locales/ru.json'), 'utf-8')
    );
    expect(uzLocale.nav.home).toBe('Bosh sahifa');
    expect(ruLocale.nav.home).toBe('Главная');
  });

  it('renders official filled SVG brand icons for Telegram, Instagram, and YouTube in Footer', async () => {
    vi.spyOn(settingsLib, 'getSiteSettings').mockResolvedValue({
      showroom_address: 'Toshkent',
      primary_phone: '+998712000000',
      secondary_phone: '',
      contact_email: 'info@zeekr.uz',
      working_hours: '09:00 - 20:00',
      map_iframe_url: '',
      usd_to_uzs_rate: 12700,
      default_loan_apr: 22,
      telegram_channel: 'https://t.me/zeekr_uzbekistan',
      instagram_url: 'https://instagram.com/zeekr.uzbekistan',
      youtube_url: 'https://youtube.com/@zeekruzbekistan',
      telegram_bot_token: '',
      telegram_chat_id: '',
    });
    vi.spyOn(dataProvider, 'getCarModels').mockResolvedValue([]);
    vi.spyOn(i18nLib, 'getCurrentLocale').mockResolvedValue('uz');

    const element = await Footer();
    const html = renderToStaticMarkup(element);

    // Official Telegram, Instagram, YouTube filled SVGs (no Lucide stroke Send icon)
    expect(html).toContain('aria-label="Telegram"');
    expect(html).toContain('aria-label="Instagram"');
    expect(html).toContain('aria-label="YouTube"');
    expect(html).not.toContain('lucide-send');
    expect(html).toContain('fill="currentColor"');
  });
});
