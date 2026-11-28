import { describe, it, expect } from 'vitest';
import { FLAGSHIP_SLUGS, selectFlagshipModels } from '@/lib/flagship';

interface MockModel {
  slug: string;
  name: string;
  isActive?: boolean;
}

const ALL_TEN_MODELS: MockModel[] = [
  { slug: 'zeekr-9x', name: 'Zeekr 9X', isActive: true },
  { slug: 'zeekr-8x', name: 'Zeekr 8X', isActive: true },
  { slug: 'zeekr-8x-yaoying', name: 'Zeekr 8X Yaoying', isActive: true },
  { slug: 'zeekr-7x', name: 'Zeekr 7X', isActive: true },
  { slug: 'zeekr-x', name: 'Zeekr X', isActive: true },
  { slug: 'zeekr-001', name: 'Zeekr 001', isActive: true },
  { slug: 'zeekr-001-all-new', name: 'Zeekr 001 All New', isActive: true },
  { slug: 'zeekr-007', name: 'Zeekr 007', isActive: true },
  { slug: 'zeekr-007-gt', name: 'Zeekr 007 GT', isActive: true },
  { slug: 'zeekr-009', name: 'Zeekr 009', isActive: true },
];

describe('selectFlagshipModels', () => {
  it('defines the expected flagship slugs in priority order', () => {
    expect(FLAGSHIP_SLUGS).toEqual(['zeekr-9x', 'zeekr-001', 'zeekr-7x', 'zeekr-007']);
  });

  it('returns the exact 4 flagship models in flagship order when all 10 models are passed', () => {
    const result = selectFlagshipModels(ALL_TEN_MODELS);

    expect(result).toHaveLength(4);
    expect(result.map((model) => model.slug)).toEqual([
      'zeekr-9x',
      'zeekr-001',
      'zeekr-7x',
      'zeekr-007',
    ]);
  });

  it('skips inactive models and fills remaining slots from other active models without duplicates', () => {
    const modelsWithInactiveAndMissing: MockModel[] = ALL_TEN_MODELS
      .filter((model) => model.slug !== 'zeekr-7x')
      .map((model) =>
        model.slug === 'zeekr-9x' ? { ...model, isActive: false } : model
      );

    const result = selectFlagshipModels(modelsWithInactiveAndMissing);

    expect(result).toHaveLength(4);
    expect(result.every((model) => model.isActive !== false)).toBe(true);
    expect(result.map((model) => model.slug)).toEqual([
      'zeekr-001',
      'zeekr-007',
      'zeekr-8x',
      'zeekr-8x-yaoying',
    ]);
    expect(new Set(result.map((model) => model.slug)).size).toBe(result.length);
  });

  it('handles empty arrays and fewer than 4 total models safely without throwing', () => {
    expect(selectFlagshipModels([])).toEqual([]);

    const twoModels: MockModel[] = [
      { slug: 'zeekr-x', name: 'Zeekr X' },
      { slug: 'zeekr-007', name: 'Zeekr 007', isActive: true },
    ];
    const result = selectFlagshipModels(twoModels);

    expect(result.map((model) => model.slug)).toEqual(['zeekr-007', 'zeekr-x']);
  });
});
