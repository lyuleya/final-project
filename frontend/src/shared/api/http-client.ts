import { tokenStorage } from '../utils/token-storage';

type HttpClientOptions = RequestInit & {
  isAuthorized?: boolean;
};

function getErrorMessage(data: unknown): string {
  if (
    typeof data === 'object' &&
    data !== null &&
    'message' in data &&
    typeof data.message === 'string'
  ) {
    return data.message;
  }

  return 'Request failed';
}

async function parseJsonResponse<T>(response: Response): Promise<T> {
  const text = await response.text();
  const data = text ? JSON.parse(text) : null;

  if (!response.ok) {
    throw new Error(getErrorMessage(data));
  }

  return data as T;
}

function createHeaders(options?: HttpClientOptions): HeadersInit {
  const headers = new Headers(options?.headers);

  if (options?.isAuthorized) {
    const token = tokenStorage.get();

    if (!token) {
      throw new Error('No token found');
    }

    headers.set('Authorization', `Bearer ${token}`);
  }

  return headers;
}

export async function fetchJson<T>(
  url: string,
  options?: HttpClientOptions,
): Promise<T> {
  const response = await fetch(url, {
    ...options,
    headers: createHeaders(options),
  });

  return parseJsonResponse<T>(response);
}

export async function publicFetchJson<T>(
  url: string,
  options?: RequestInit,
): Promise<T> {
  return fetchJson<T>(url, options);
}

export async function authorizedFetchJson<T>(
  url: string,
  options?: RequestInit,
): Promise<T> {
  return fetchJson<T>(url, {
    ...options,
    isAuthorized: true,
  });
}