export function isValidEmail(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());
}

export function isValidNickname(value: string) {
  return /^[a-z0-9_]{3,30}$/.test(value.trim());
}