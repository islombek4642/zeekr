export const FLAGSHIP_SLUGS = ['zeekr-9x', 'zeekr-001', 'zeekr-7x', 'zeekr-007'] as const;

/**
 * Selects up to `limit` active models, prioritizing `FLAGSHIP_SLUGS` in order
 * and filling any remaining slots from the other active models without duplicates.
 */
export function selectFlagshipModels<T extends { slug: string; isActive?: boolean }>(
  models: T[],
  limit = 4
): T[] {
  if (limit <= 0 || models.length === 0) {
    return [];
  }

  const activeModels = models.filter((model) => model.isActive !== false);
  const selected: T[] = [];
  const selectedSlugs = new Set<string>();

  for (const slug of FLAGSHIP_SLUGS) {
    if (selected.length >= limit) break;
    const match = activeModels.find((model) => model.slug === slug);
    if (match && !selectedSlugs.has(match.slug)) {
      selected.push(match);
      selectedSlugs.add(match.slug);
    }
  }

  for (const model of activeModels) {
    if (selected.length >= limit) break;
    if (!selectedSlugs.has(model.slug)) {
      selected.push(model);
      selectedSlugs.add(model.slug);
    }
  }

  return selected;
}
