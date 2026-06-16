import { create } from "zustand";

import {
  getCurrentUserService,
  logoutService,
  refreshTokenService,
  type AuthRole,
  type AuthUser,
  type CurrentUserResponse,
  type LoginResponse,
  type RefreshTokenResponse,
} from "@/services/authService";
import {
  clearAuthSession,
  loadAuthSession,
  saveAuthSession,
} from "@/services/authStorage";

interface AuthState {
  isAuthenticated: boolean;
  isHydrated: boolean;
  isInitializing: boolean;
  profileVersion: number;
  refreshToken: string | null;
  role: AuthRole | null;
  token: string | null;
  user: AuthUser | null;
}

interface AuthActions {
  clearAuth: () => Promise<void>;
  hydrateAuth: () => Promise<void>;
  logout: () => Promise<void>;
  refreshAuthToken: () => Promise<RefreshTokenResponse | null>;
  setAuth: (auth: LoginResponse) => Promise<void>;
  updateCurrentUser: (currentUser: CurrentUserResponse) => Promise<void>;
}

export interface AuthStore extends AuthState, AuthActions {}

const emptyAuthState = {
  isAuthenticated: false,
  profileVersion: 0,
  refreshToken: null,
  role: null,
  token: null,
  user: null,
};

function getAuthenticatedState(session: LoginResponse) {
  return {
    isAuthenticated: true,
    refreshToken: session.refreshToken,
    role: session.role,
    token: session.token,
    user: session.user,
  };
}

export const useAuthStore = create<AuthStore>((set, get) => ({
  ...emptyAuthState,
  isHydrated: false,
  isInitializing: false,
  clearAuth: async () => {
    await clearAuthSession();
    set({
      ...emptyAuthState,
      isHydrated: true,
      isInitializing: false,
    });
  },
  hydrateAuth: async () => {
    const { isHydrated, isInitializing } = get();

    if (isHydrated || isInitializing) {
      return;
    }

    set({ isInitializing: true });

    const storedSession = await loadAuthSession();

    if (!storedSession) {
      set({
        ...emptyAuthState,
        isHydrated: true,
        isInitializing: false,
      });
      return;
    }

    set({
      ...getAuthenticatedState(storedSession),
      isHydrated: false,
      isInitializing: true,
    });

    try {
      const currentUser = await getCurrentUserService();
      const latestStoredSession = await loadAuthSession();
      const nextSession: LoginResponse = {
        refreshToken:
          latestStoredSession?.refreshToken ?? storedSession.refreshToken,
        role: currentUser.role ?? storedSession.role,
        token: latestStoredSession?.token ?? storedSession.token,
        user: currentUser.user,
      };

      await saveAuthSession(nextSession);
      set({
        ...getAuthenticatedState(nextSession),
        isHydrated: true,
        isInitializing: false,
        profileVersion: get().profileVersion + 1,
      });
    } catch {
      await clearAuthSession();
      set({
        ...emptyAuthState,
        isHydrated: true,
        isInitializing: false,
      });
    }
  },
  logout: async () => {
    const { refreshToken, token } = get();

    set({
      ...emptyAuthState,
      isHydrated: true,
      isInitializing: false,
    });

    try {
      await clearAuthSession();
    } catch {
      // The UI should still leave the protected area even if native storage cleanup fails.
    } finally {
      void logoutService(refreshToken ?? undefined, token ?? undefined).catch(
        () => {
          // The local session is already gone if the server already expired the session.
        },
      );
    }
  },
  refreshAuthToken: async () => {
    const state = get();

    if (!state.refreshToken || !state.role || !state.user) {
      return null;
    }

    const nextTokens = await refreshTokenService(state.refreshToken);
    const nextSession: LoginResponse = {
      refreshToken: nextTokens.refreshToken,
      role: state.role,
      token: nextTokens.token,
      user: state.user,
    };

    await saveAuthSession(nextSession);
    set({
      ...getAuthenticatedState(nextSession),
      isHydrated: true,
      isInitializing: false,
    });

    return nextTokens;
  },
  setAuth: async (auth) => {
    await saveAuthSession(auth);
    set({
      ...getAuthenticatedState(auth),
      isHydrated: true,
      isInitializing: false,
      profileVersion: get().profileVersion + 1,
    });
  },
  updateCurrentUser: async (currentUser) => {
    const state = get();

    if (!state.token || !state.refreshToken || !state.role) {
      return;
    }

    const nextSession: LoginResponse = {
      refreshToken: state.refreshToken,
      role: currentUser.role ?? state.role,
      token: state.token,
      user: currentUser.user,
    };

    await saveAuthSession(nextSession);
    set({
      ...getAuthenticatedState(nextSession),
      isHydrated: true,
      isInitializing: false,
      profileVersion: state.profileVersion + 1,
    });
  },
}));
