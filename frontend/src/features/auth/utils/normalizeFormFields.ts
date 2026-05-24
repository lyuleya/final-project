export function normalizeFormFields<T extends Record<string, string>>(fields: T): T {
  return Object.fromEntries(
    Object.entries(fields).map(([key, value]) => [key, value.trim()])
  ) as T;
}