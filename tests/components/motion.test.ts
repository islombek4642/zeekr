import fs from 'node:fs';
import path from 'node:path';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, it, expect } from 'vitest';
import {
  RevealOnScroll,
  KineticCounter,
  SpotlightCard,
  formatCounterValue,
} from '@/components/ui/MotionPrimitives';

describe('MotionPrimitives', () => {
  it('formats counter values with fixed decimals', () => {
    expect(formatCounterValue(2.84, 2)).toBe('2.84');
    expect(formatCounterValue(870, 0)).toBe('870');
    expect(formatCounterValue(800, 0)).toBe('800');
    expect(formatCounterValue(0, 2)).toBe('0.00');
  });

  it('exports RevealOnScroll, KineticCounter, SpotlightCard, and formatCounterValue', () => {
    expect(typeof RevealOnScroll).toBe('function');
    expect(typeof KineticCounter).toBe('function');
    expect(typeof SpotlightCard).toBe('function');
    expect(typeof formatCounterValue).toBe('function');
  });

  it('renders SSR-safe HTML without window or document errors', () => {
    const revealHtml = renderToStaticMarkup(
      React.createElement(RevealOnScroll, {
        delayMs: 120,
        direction: 'up',
        className: 'custom-reveal',
        children: React.createElement('span', null, 'Reveal Content'),
      })
    );
    expect(revealHtml).toContain('Reveal Content');
    expect(revealHtml).toContain('custom-reveal');

    const counterHtml = renderToStaticMarkup(
      React.createElement(KineticCounter, {
        target: 2.84,
        decimals: 2,
        suffix: ' s',
        className: 'custom-counter',
      })
    );
    expect(counterHtml).toContain('2.84');
    expect(counterHtml).toContain(' s');
    expect(counterHtml).toContain('custom-counter');

    const spotlightHtml = renderToStaticMarkup(
      React.createElement(SpotlightCard, {
        className: 'custom-spotlight',
        children: React.createElement('div', null, 'Card Body'),
      })
    );
    expect(spotlightHtml).toContain('Card Body');
    expect(spotlightHtml).toContain('custom-spotlight');
    expect(spotlightHtml).not.toContain('perspective(1000px)');
  });

  it('uses Tailwind v4 motion-reduce important suffix syntax and avoids v3 prefix syntax', () => {
    const motionPath = path.resolve(
      process.cwd(),
      'src/components/ui/MotionPrimitives.tsx'
    );
    const source = fs.readFileSync(motionPath, 'utf-8');

    expect(source).toContain('motion-reduce:opacity-100!');
    expect(source).not.toContain('motion-reduce:!');
  });
});

describe('globals.css GPU keyframes & reduced-motion rules', () => {
  it('defines zeekr-ticker, zeekr-hero-reveal, zeekr-border-beam keyframes and reduced-motion media query', () => {
    const cssPath = path.resolve(process.cwd(), 'src/app/globals.css');
    const css = fs.readFileSync(cssPath, 'utf-8');

    expect(css).toContain('@keyframes zeekr-ticker');
    expect(css).toContain('@keyframes zeekr-hero-reveal');
    expect(css).toContain('@keyframes zeekr-border-beam');
    expect(css).toContain('.animate-zeekr-ticker');
    expect(css).toContain('.animate-zeekr-hero-reveal');
    expect(css).toContain('.zeekr-border-beam');
    expect(css).toContain('@media (prefers-reduced-motion: reduce)');
  });
});
