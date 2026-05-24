export function localize(
  ukValue: string,
  enValue: string | null | undefined,
  language: string,
): string {
  return language === 'uk' ? ukValue : enValue || ukValue;
}