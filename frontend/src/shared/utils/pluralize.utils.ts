export function pluralizeMovements(count: number, language: string): string {
  if (language === 'en') {
    return count === 1 ? 'movement' : 'movements';
  }

  const lastTwo = count % 100;
  const lastOne = count % 10;

  if (lastTwo >= 11 && lastTwo <= 19) return 'рухів';
  if (lastOne === 1) return 'рух';
  if (lastOne >= 2 && lastOne <= 4) return 'рухи';
  return 'рухів';
}