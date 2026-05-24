export function parseId(raw: string | undefined): number | null {
  const id = Number(raw);
  return Number.isNaN(id) || id <= 0 ? null : id;
}