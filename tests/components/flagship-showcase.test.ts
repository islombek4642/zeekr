import { describe, it, expect, vi } from 'vitest';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import fs from 'fs';
import path from 'path';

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

import { FlagshipShowcase } from '@/components/home/FlagshipShowcase';
import { KineticSpecTicker } from '@/components/home/KineticSpecTicker';
import { HeroSection } from '@/components/home/HeroSection';

const SAMPLE_MODELS = [
  {
    id: 'm1',
    slug: 'zeekr-9x',
    name: 'Zeekr 9X',
    tagline: 'Flagship Hybrid SUV',
    basePriceUSD: 85000,
    acceleration0100: 3.1,
    rangeKm: 1000,
    batteryKwh: 70,
    mainImage: '/images/cars/zeekr-9x/main.jpg',
  },
  {
    id: 'm2',
    slug: 'zeekr-001',
    name: 'Zeekr 001',
    tagline: 'Shooting Brake',
    basePriceUSD: 45000,
    acceleration0100: 3.8,
    rangeKm: 741,
    batteryKwh: 100,
    mainImage: '/images/cars/zeekr-001/main.jpg',
  },
  {
    id: 'm3',
    slug: 'zeekr-7x',
    name: 'Zeekr 7X',
    tagline: 'Family Electric SUV',
    basePriceUSD: 42000,
    acceleration0100: 3.8,
    rangeKm: 780,
    batteryKwh: 100,
    mainImage: '/images/cars/zeekr-7x/main.jpg',
  },
  {
    id: 'm4',
    slug: 'zeekr-007',
    name: 'Zeekr 007',
    tagline: 'High-tech Sedan',
    basePriceUSD: 38000,
    acceleration0100: 2.84,
    rangeKm: 870,
    batteryKwh: 100,
    mainImage: '/images/cars/zeekr-007/main.jpg',
  },
  {
    id: 'm5',
    slug: 'zeekr-x',
    name: 'Zeekr X',
    tagline: 'Urban Compact SUV',
    basePriceUSD: 32000,
    acceleration0100: 3.7,
    rangeKm: 560,
    batteryKwh: 66,
    mainImage: '/images/cars/zeekr-x/main.jpg',
  },
  {
    id: 'm6',
    slug: 'zeekr-009',
    name: 'Zeekr 009',
    tagline: 'Executive MPV',
    basePriceUSD: 78000,
    acceleration0100: 4.5,
    rangeKm: 822,
    batteryKwh: 140,
    mainImage: '/images/cars/zeekr-009/main.jpg',
  },
];

describe('Homepage Kinetic Hero, Spec Ticker & 4-Flagship Showcase', () => {
  it('HomePage imports and renders FlagshipShowcase and KineticSpecTicker without ModelShowcase', () => {
    const pageSource = fs.readFileSync(
      path.join(process.cwd(), 'src/app/(public)/page.tsx'),
      'utf-8'
    );

    expect(pageSource).toContain('FlagshipShowcase');
    expect(pageSource).toContain('KineticSpecTicker');
    expect(pageSource).not.toContain('ModelShowcase');
    expect(pageSource).toMatch(/<KineticSpecTicker\s*\/>/);
    expect(pageSource).toMatch(/<FlagshipShowcase\b/);
  });

  it('FlagshipShowcase uses selectFlagshipModels, SpotlightCard, RevealOnScroll, and renders 4 flagships + /models CTA with total count', () => {
    const showcaseSource = fs.readFileSync(
      path.join(process.cwd(), 'src/components/home/FlagshipShowcase.tsx'),
      'utf-8'
    );

    expect(showcaseSource).toContain('selectFlagshipModels');
    expect(showcaseSource).toContain('SpotlightCard');
    expect(showcaseSource).toContain('RevealOnScroll');
    expect(showcaseSource).toContain('CarImage');

    const html = renderToStaticMarkup(
      React.createElement(FlagshipShowcase, {
        models: SAMPLE_MODELS,
        rate: 12800,
      })
    );

    expect(html).toContain('Zeekr 9X');
    expect(html).toContain('Zeekr 001');
    expect(html).toContain('Zeekr 7X');
    expect(html).toContain('Zeekr 007');
    expect(html).not.toContain('Zeekr X');
    expect(html).not.toContain('Zeekr 009');
    expect(html).toContain('href="/models"');
    expect(html).toContain('6');
    expect(html).toContain('aspect-[16/10]');
    expect(html).toContain('object-cover');
  });

  it('KineticSpecTicker uses animate-zeekr-ticker and marks duplicated track aria-hidden="true"', () => {
    const tickerSource = fs.readFileSync(
      path.join(process.cwd(), 'src/components/home/KineticSpecTicker.tsx'),
      'utf-8'
    );

    expect(tickerSource).toContain('animate-zeekr-ticker');
    expect(tickerSource).toContain('aria-hidden="true"');

    const html = renderToStaticMarkup(React.createElement(KineticSpecTicker));
    expect(html).toContain('animate-zeekr-ticker');
    expect(html).toContain('aria-hidden="true"');
  });

  it('HeroSection uses KineticCounter, animate-zeekr-hero-reveal, prefers-reduced-motion guard, and keeps /models link', () => {
    const heroSource = fs.readFileSync(
      path.join(process.cwd(), 'src/components/home/HeroSection.tsx'),
      'utf-8'
    );

    expect(heroSource).toContain('KineticCounter');
    expect(heroSource).toContain('animate-zeekr-hero-reveal');
    expect(heroSource).toContain('prefers-reduced-motion');
    expect(heroSource).toContain('requestAnimationFrame');

    const html = renderToStaticMarkup(React.createElement(HeroSection));
    expect(html).toContain('href="/models"');
    expect(html).toContain('animate-zeekr-hero-reveal');
    expect(html).toContain('2.84');
    expect(html).toContain('870');
    expect(html).toContain('800');
  });
});
