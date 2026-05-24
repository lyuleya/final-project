import { beforeEach, describe, expect, it, vi } from 'vitest';
import { isAvailableAssetUrl } from '../../src/shared/utils/asset-url.utils';
import { blurActiveElement } from '../../src/shared/utils/focus.utils';
import { localize } from '../../src/shared/utils/localize.utils';
import { parseId } from '../../src/shared/utils/parse-id.utils';
import { pluralizeMovements } from '../../src/shared/utils/pluralize.utils';
import { createMailToHref, getBoldTextValue, getLinkParts, isBoldTextToken, isExternalLink } from '../../src/shared/utils/text-formatting.utils';
import { tokenStorage } from '../../src/shared/utils/token-storage';
import { getUserInitials } from '../../src/shared/utils/user.utils';
import { isValidEmail, isValidNickname } from '../../src/shared/utils/validation.utils';

function createHeadResponse(ok: boolean, contentType: string) {
  return {
    ok,
    headers: {
      get: vi.fn(() => contentType),
    },
  } as unknown as Response;
}

describe('shared utils', () => {
  beforeEach(() => {
    localStorage.clear();
    sessionStorage.clear();
    vi.restoreAllMocks();
  });

  describe('localize', () => {
    it('returns the Ukrainian value for the Ukrainian language', () => {
      expect(localize('Повільний вальс', 'Slow Waltz', 'uk')).toBe('Повільний вальс');
    });

    it('returns the English value for non-Ukrainian language and falls back to Ukrainian', () => {
      expect(localize('Повільний вальс', 'Slow Waltz', 'en')).toBe('Slow Waltz');
      expect(localize('Танго', null, 'en')).toBe('Танго');
      expect(localize('Самба', undefined, 'en')).toBe('Самба');
    });
  });

  describe('parseId', () => {
    it('parses positive numeric route params', () => {
      expect(parseId('15')).toBe(15);
    });

    it('returns null for invalid or non-positive values', () => {
      expect(parseId(undefined)).toBeNull();
      expect(parseId('abc')).toBeNull();
      expect(parseId('0')).toBeNull();
      expect(parseId('-4')).toBeNull();
    });
  });

  describe('pluralizeMovements', () => {
    it('uses English singular and plural forms', () => {
      expect(pluralizeMovements(1, 'en')).toBe('movement');
      expect(pluralizeMovements(2, 'en')).toBe('movements');
    });

    it('uses the correct Ukrainian plural forms', () => {
      expect(pluralizeMovements(1, 'uk')).toBe('рух');
      expect(pluralizeMovements(2, 'uk')).toBe('рухи');
      expect(pluralizeMovements(5, 'uk')).toBe('рухів');
      expect(pluralizeMovements(11, 'uk')).toBe('рухів');
      expect(pluralizeMovements(22, 'uk')).toBe('рухи');
    });
  });

  describe('text formatting helpers', () => {
    it('detects and unwraps bold text tokens', () => {
      expect(isBoldTextToken('**important**')).toBe(true);
      expect(isBoldTextToken('*important*')).toBe(false);
      expect(getBoldTextValue('**important**')).toBe('important');
    });

    it('extracts markdown link parts', () => {
      expect(getLinkParts('[LUMI](/about)')).toEqual({ label: 'LUMI', path: '/about' });
      expect(getLinkParts('plain text')).toBeNull();
    });

    it('builds mailto links and detects external links', () => {
      expect(createMailToHref('support_lumi@gmail.com')).toBe('mailto:support_lumi@gmail.com');
      expect(isExternalLink('https://example.com')).toBe(true);
      expect(isExternalLink('http://example.com')).toBe(true);
      expect(isExternalLink('/contacts')).toBe(false);
    });
  });

  describe('tokenStorage', () => {
    it('stores remembered tokens in localStorage', () => {
      tokenStorage.set('local-token');

      expect(localStorage.getItem('access_token')).toBe('local-token');
      expect(sessionStorage.getItem('access_token')).toBeNull();
      expect(tokenStorage.get()).toBe('local-token');
    });

    it('stores temporary tokens in sessionStorage', () => {
      tokenStorage.set('session-token', false);

      expect(localStorage.getItem('access_token')).toBeNull();
      expect(sessionStorage.getItem('access_token')).toBe('session-token');
      expect(tokenStorage.get()).toBe('session-token');
    });

    it('removes tokens from both storages before setting a new value', () => {
      tokenStorage.set('old-local');
      tokenStorage.set('new-session', false);
      tokenStorage.remove();

      expect(localStorage.getItem('access_token')).toBeNull();
      expect(sessionStorage.getItem('access_token')).toBeNull();
      expect(tokenStorage.get()).toBeNull();
    });
  });

  describe('user and validation helpers', () => {
    it('creates initials from a display name', () => {
      expect(getUserInitials('  Людмила Убоженко  ')).toBe('ЛУ');
      expect(getUserInitials('lumi')).toBe('L');
      expect(getUserInitials('')).toBe('');
    });

    it('validates emails and nicknames', () => {
      expect(isValidEmail(' user@example.com ')).toBe(true);
      expect(isValidEmail('invalid-email')).toBe(false);
      expect(isValidNickname('lumi_2026')).toBe(true);
      expect(isValidNickname('Lu')).toBe(false);
      expect(isValidNickname('людмила')).toBe(false);
    });
  });

  describe('asset url helper', () => {
    it('returns false for an empty URL', async () => {
      expect(await isAvailableAssetUrl('')).toBe(false);
    });

    it('returns true only for successful non-HTML responses', async () => {
      const fetchMock = vi.spyOn(globalThis, 'fetch').mockResolvedValue(createHeadResponse(true, 'model/gltf-binary'));

      await expect(isAvailableAssetUrl('/models/female/94.glb')).resolves.toBe(true);
      expect(fetchMock).toHaveBeenCalledWith('/models/female/94.glb', { method: 'HEAD', signal: undefined });
    });

    it('returns false for HTML, failed responses, and network errors', async () => {
      vi.spyOn(globalThis, 'fetch')
        .mockResolvedValueOnce(createHeadResponse(true, 'text/html'))
        .mockResolvedValueOnce(createHeadResponse(false, 'model/gltf-binary'))
        .mockRejectedValueOnce(new Error('Network error'));

      await expect(isAvailableAssetUrl('/index.html')).resolves.toBe(false);
      await expect(isAvailableAssetUrl('/missing.glb')).resolves.toBe(false);
      await expect(isAvailableAssetUrl('/offline.glb')).resolves.toBe(false);
    });
  });

  describe('focus helper', () => {
    it('blurs the active HTMLElement', () => {
      const input = document.createElement('input');
      document.body.append(input);
      input.focus();

      const blurSpy = vi.spyOn(input, 'blur');
      blurActiveElement();

      expect(blurSpy).toHaveBeenCalledTimes(1);
      input.remove();
    });
  });
});
