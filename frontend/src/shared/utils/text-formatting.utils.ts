export const INLINE_TEXT_TOKEN_PATTERN =
  /(\*\*[^*]+\*\*|\[[^\]]+\]\([^)]+\)|[^\s@]+@[^\s@]+\.[^\s@.,;:!?]+)/g;

export type LinkParts = {
  label: string;
  path: string;
};

export function createMailToHref(email: string) {
  return `mailto:${email}`;
}

export function isBoldTextToken(value: string) {
  return value.startsWith("**") && value.endsWith("**");
}

export function getBoldTextValue(value: string) {
  return value.slice(2, -2);
}

export function getLinkParts(value: string): LinkParts | null {
  const match = value.match(/^\[([^\]]+)\]\(([^)]+)\)$/);

  if (!match) {
    return null;
  }

  const [, label, path] = match;

  return {
    label,
    path,
  };
}

export function isExternalLink(path: string) {
  return path.startsWith("http://") || path.startsWith("https://");
}
