import { useEffect, useMemo, useState, type ReactNode } from 'react';
import { getCurrentUser, loginUser, registerUser } from './api/auth.api';
import type { LoginRequestDto, PublicUser, RegisterRequestDto } from './types/auth.types';
import { tokenStorage } from '../../shared/utils/token-storage';
import { useI18n } from '../../shared/i18n/useI18n';
import { AuthContext, type AuthContextValue } from './auth-context';
import { connectSocket, disconnectSocket } from '../chat/socket/socket';

export function AuthProvider({ children }: { children: ReactNode }) {
  const { setLanguage } = useI18n();

  const [user, setUser] = useState<PublicUser | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function restoreSession() {
      const token = tokenStorage.get();

      if (!token) {
        setIsLoading(false);
        return;
      }

      try {
        const currentUser = await getCurrentUser();

        setUser(currentUser);
        setLanguage(currentUser.preferred_language);
        connectSocket();
      } catch {
        tokenStorage.remove();
        setUser(null);
      } finally {
        setIsLoading(false);
      }
    }

    restoreSession();
  }, [setLanguage]);

  const value = useMemo<AuthContextValue>(() => {
    return {
      user,
      isAuthorized: Boolean(user),
      isLoading,

      async login(
        payload: LoginRequestDto,
        options: { shouldRemember: boolean } = { shouldRemember: true },
      ) {
        const authResult = await loginUser(payload);

        tokenStorage.set(authResult.token, options.shouldRemember);
        setUser(authResult.user);
        setLanguage(authResult.user.preferred_language);
        connectSocket();
      },

      async register(payload: RegisterRequestDto) {
        const authResult = await registerUser(payload);

        tokenStorage.set(authResult.token, true);
        setUser(authResult.user);
        setLanguage(authResult.user.preferred_language);
        connectSocket();
      },

      logout() {
        tokenStorage.remove();
        disconnectSocket();
        setUser(null);
      },

      setCurrentUser(updatedUser: PublicUser | null) {
        setUser(updatedUser);
      },

      loginWithToken(token: string, user: PublicUser) {
        tokenStorage.set(token, true);
        setUser(user);
        setLanguage(user.preferred_language);
        connectSocket();
      },
    };
  }, [isLoading, setLanguage, user]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}