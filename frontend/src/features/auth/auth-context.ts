import { createContext } from 'react';
import type { LoginRequestDto, PublicUser, RegisterRequestDto } from './types/auth.types';

export type AuthContextValue = {
  user: PublicUser | null;
  isAuthorized: boolean;
  isLoading: boolean;
  login: (
    payload: LoginRequestDto,
    options?: { shouldRemember: boolean },
  ) => Promise<void>;
  register: (payload: RegisterRequestDto) => Promise<void>;
  logout: () => void;
  setCurrentUser: (user: PublicUser | null) => void;
  loginWithToken: (token: string, user: PublicUser) => void;
};

export const AuthContext = createContext<AuthContextValue | null>(null);