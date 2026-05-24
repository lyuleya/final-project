import { localize } from '../../../shared/utils/localize.utils';
import type { DanceDto } from '../types/dance.types';
import type { DanceGridItem } from '../components/catalog/DanceGrid';

export function calculateProgressPercentage(
  completedCount: number,
  totalCount: number,
): number {
  if (totalCount === 0) return 0;
  return Math.round((completedCount / totalCount) * 100);
}

export function normalizeDifficulty(value: string): string {
  return value.trim().toLowerCase();
}

export function getLocalizedDanceName(dance: DanceDto, language: string): string {
  return localize(dance.name_uk, dance.name_en, language);
}

export function getLocalizedDanceDescription(dance: DanceDto, language: string): string {
  return localize(dance.description_short_uk, dance.description_short_en, language);
}

export function getLocalizedDifficulty(dance: DanceDto, language: string): string {
  return localize(dance.difficulty_level_uk, dance.difficulty_level_en, language);
}

export function toDanceGridItem(dance: DanceDto, language: string): DanceGridItem {
  return {
    id: dance.id,
    name: getLocalizedDanceName(dance, language),
    description: getLocalizedDanceDescription(dance, language),
    difficulty: getLocalizedDifficulty(dance, language),
    movementsCount: Number(dance.movements_count || 0),
  };
}

export function filterDances(
  dances: DanceDto[],
  language: string,
  search: string,
  difficulty: string,
): DanceDto[] {
  return dances.filter((dance) => {
    const name = getLocalizedDanceName(dance, language);
    const matchesSearch = name.toLowerCase().includes(search.trim().toLowerCase());
    const matchesDifficulty =
      difficulty === 'all' ||
      normalizeDifficulty(dance.difficulty_level_en).includes(difficulty);

    return matchesSearch && matchesDifficulty;
  });
}

const DANCE_ORDER: Record<string, number> = {
  'samba': 1,
  'cha-cha-cha': 2,
  'rumba': 3,
  'paso doble': 4,
  'jive': 5,
  'slow waltz': 6,
  'tango': 7,
  'viennese waltz': 8,
  'foxtrot': 9,
  'quickstep': 10,
};

export function sortDances(dances: DanceDto[]): DanceDto[] {
  return [...dances].sort((a, b) => {
    const orderA = DANCE_ORDER[(a.name_en ?? '').toLowerCase()] ?? 99;
    const orderB = DANCE_ORDER[(b.name_en ?? '').toLowerCase()] ?? 99;
    return orderA - orderB;
  });
}