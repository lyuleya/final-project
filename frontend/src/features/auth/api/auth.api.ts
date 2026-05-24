import type {
  AuthResponseDto,
  LoginRequestDto,
  PublicUser,
  RegisterRequestDto,
} from '../types/auth.types';
import { API_BASE_URL } from '../../../shared/config/api';
import { authorizedFetchJson, publicFetchJson } from '../../../shared/api/http-client';

export async function registerUser(
  payload: RegisterRequestDto,
): Promise<AuthResponseDto> {
  return publicFetchJson<AuthResponseDto>(`${API_BASE_URL}/auth/register`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(payload),
  });
}

export async function loginUser(
  payload: LoginRequestDto,
): Promise<AuthResponseDto> {
  return publicFetchJson<AuthResponseDto>(`${API_BASE_URL}/auth/login`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(payload),
  });
}

export async function getCurrentUser(): Promise<PublicUser> {
  return authorizedFetchJson<PublicUser>(`${API_BASE_URL}/auth/me`);
}

export async function requestPasswordReset(
  email: string,
): Promise<{ success: boolean }> {
  return publicFetchJson<{ success: boolean }>(
    `${API_BASE_URL}/auth/forgot-password`,
    {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ email }),
    },
  );
}

export async function resetPassword(payload: {
  token: string;
  new_password: string;
}): Promise<AuthResponseDto> {
  return publicFetchJson<AuthResponseDto>(
    `${API_BASE_URL}/auth/reset-password`,
    {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload),
    },
  );
}