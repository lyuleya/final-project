import { describe, expect, it } from 'vitest';
import type { DanceDto } from '../../src/features/dances/types/dance.types';
import {
  calculateProgressPercentage,
  filterDances,
  getLocalizedDanceDescription,
  getLocalizedDanceName,
  getLocalizedDifficulty,
  normalizeDifficulty,
  sortDances,
  toDanceGridItem,
} from '../../src/features/dances/utils/dance.utils';

function createDance(overrides: Partial<DanceDto>): DanceDto {
  return {
    id: 1,
    name_uk: 'Повільний вальс',
    name_en: 'Slow Waltz',
    description_short_uk: 'Базовий стандартний танець',
    description_short_en: 'Basic standard dance',
    description_long_uk: 'Довгий опис',
    description_long_en: 'Long description',
    difficulty_level_uk: 'Початковий',
    difficulty_level_en: 'Low',
    created_at: '2026-01-01',
    updated_at: '2026-01-01',
    movements_count: 6,
    ...overrides,
  };
}

describe('dance utils', () => {
  it('calculates progress percentage and handles empty totals', () => {
    expect(calculateProgressPercentage(3, 6)).toBe(50);
    expect(calculateProgressPercentage(2, 3)).toBe(67);
    expect(calculateProgressPercentage(5, 0)).toBe(0);
  });

  it('normalizes difficulty values', () => {
    expect(normalizeDifficulty('  MEDIUM  ')).toBe('medium');
  });

  it('returns localized dance fields', () => {
    const dance = createDance({ description_short_en: null, name_en: null });

    expect(getLocalizedDanceName(dance, 'uk')).toBe('Повільний вальс');
    expect(getLocalizedDanceName(dance, 'en')).toBe('Повільний вальс');
    expect(getLocalizedDanceDescription(dance, 'en')).toBe('Базовий стандартний танець');
    expect(getLocalizedDifficulty(dance, 'en')).toBe('Low');
  });

  it('maps DTO to a grid item with numeric movement count', () => {
    const item = toDanceGridItem(createDance({ movements_count: '8' }), 'en');

    expect(item).toEqual({
      id: 1,
      name: 'Slow Waltz',
      description: 'Basic standard dance',
      difficulty: 'Low',
      movementsCount: 8,
    });
  });

  it('filters by localized name and difficulty', () => {
    const dances = [
      createDance({ id: 1, name_en: 'Slow Waltz', difficulty_level_en: 'Low' }),
      createDance({ id: 2, name_uk: 'Танго', name_en: 'Tango', difficulty_level_en: 'High' }),
    ];

    expect(filterDances(dances, 'en', 'waltz', 'all')).toHaveLength(1);
    expect(filterDances(dances, 'en', '', 'high')).toEqual([dances[1]]);
    expect(filterDances(dances, 'uk', 'тан', 'all')).toEqual([dances[1]]);
  });

  it('sorts known dances by syllabus order and keeps unknown dances last', () => {
    const dances = [
      createDance({ id: 10, name_en: 'Mystery Dance' }),
      createDance({ id: 2, name_en: 'Tango' }),
      createDance({ id: 6, name_en: 'Samba' }),
      createDance({ id: 5, name_en: 'Quickstep' }),
    ];

    expect(sortDances(dances).map((dance) => dance.name_en)).toEqual([
      'Samba',
      'Tango',
      'Quickstep',
      'Mystery Dance',
    ]);
    expect(sortDances(dances)).not.toBe(dances);
  });
});
