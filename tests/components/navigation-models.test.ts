import fs from 'node:fs';
import path from 'node:path';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, it, expect, vi, afterEach } from 'vitest';
import * as dataProvider from '@/lib/data-provider';
import * as settingsLib from '@/lib/settings';
import * as i18nLib from '@/lib/i18n';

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

describe('Dedicated /models catalog page', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('exists, exports force-dynamic, and renders ModelShowcase with editorial header', async () => {
    const modelsPagePath = path.resolve(
      process.cwd(),
      'src/app/(public)/models/page.tsx'
    );
    expect(fs.existsSync(modelsPagePath)).toBe(true);

    const source = fs.readFileSync(modelsPagePath, 'utf-8');
    expect(source).toContain('ModelShowcase');

    vi.spyOn(settingsLib, 'getSiteSettings').mockResolvedValue({
      showroom_address: 'Toshkent, Amir Temur 100',
      primary_phone: '+998712000000',
      secondary_phone: '',
      contact_email: 'info@zeekr.uz',
      working_hours: '09:00 - 20:00',
      map_iframe_url: '',
      usd_to_uzs_rate: 12700,
      default_loan_apr: 22,
      telegram_channel: '',
      instagram_url: '',
      youtube_url: '',
      telegram_bot_token: '',
      telegram_chat_id: '',
    });

    vi.spyOn(i18nLib, 'getCurrentLocale').mockResolvedValue('uz');

    vi.spyOn(dataProvider, 'getCarModels').mockResolvedValue([
      {
        id: 'm1',
        slug: 'zeekr-001',
        name: 'Zeekr 001',
        tagline: 'Flagship Shooting Brake',
        description: 'Desc',
        basePriceUSD: 48000,
        acceleration0100: 3.3,
        rangeKm: 750,
        batteryKwh: 100,
        powerHp: 789,
        drivetrain: 'AWD',
        mainImage: '/images/cars/zeekr-001/main.jpg',
        galleryImages: [],
        colors: [],
        trims: [],
        isActive: true,
      },
      {
        id: 'm2',
        slug: 'zeekr-7x',
        name: 'Zeekr 7X',
        tagline: 'Electric Family SUV',
        description: 'Desc',
        basePriceUSD: 42000,
        acceleration0100: 3.8,
        rangeKm: 705,
        batteryKwh: 100,
        powerHp: 646,
        drivetrain: 'AWD',
        mainImage: '/images/cars/zeekr-7x/main.jpg',
        galleryImages: [],
        colors: [],
        trims: [],
        isActive: true,
      },
    ]);

    const modelsPageModule = await import('@/app/(public)/models/page');
    expect(modelsPageModule.dynamic).toBe('force-dynamic');

    const element = await modelsPageModule.default();
    const html = renderToStaticMarkup(element);

    expect(html).toContain('Zeekr 001');
    expect(html).toContain('Zeekr 7X');
    expect(html).toContain('id="models"');
    expect(html).toContain('2');
  });
});

describe('Navigation migration from #models to /models', () => {
  const targetFiles = [
    { relativePath: 'src/components/layout/Header.tsx', token: 'HeaderNav' },
    { relativePath: 'src/components/layout/HeaderNav.tsx', token: "href: '/models'" },
    { relativePath: 'src/components/layout/MobileMenu.tsx', token: "href: '/models'" },
    { relativePath: 'src/components/home/HeroSection.tsx', token: 'href="/models"' },
    { relativePath: 'src/app/(public)/models/[slug]/page.tsx', token: 'href="/models"' },
  ];

  it.each(targetFiles)(
    '$relativePath links to "/models" and contains zero "#models" or "/#models" links',
    ({ relativePath, token }) => {
      const filePath = path.resolve(process.cwd(), relativePath);
      const source = fs.readFileSync(filePath, 'utf-8');

      expect(source).toContain(token);
      expect(source).not.toMatch(/href=["']\/?#models["']/);
      expect(source).not.toContain('"#models"');
      expect(source).not.toContain("'#models'");
      expect(source).not.toContain('"/#models"');
      expect(source).not.toContain("'/#models'");
    }
  );
});
