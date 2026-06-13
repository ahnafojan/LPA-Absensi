import { create } from "zustand";

import type { AuthRole, AuthUser, LoginResponse } from "@/services/authService";

interface AuthState {
  token: string | null;
  role: AuthRole | null;
  user: AuthUser | null;
  isAuthenticated: boolean;
}

interface AuthActions {
  setAuth: (auth: LoginResponse) => void;
  logout: () => void;
}

export interface AuthStore extends AuthState, AuthActions {}

export const useAuthStore = create<AuthStore>((set) => ({
  token: null,
  role: null,
  user: null,
  isAuthenticated: false,
  setAuth: (auth) => {
    set({
      token: auth.token,
      role: auth.role,
      user: auth.user,
      isAuthenticated: true,
    });
  },
  logout: () => {
    set({
      token: null,
      role: null,
      user: null,
      isAuthenticated: false,
    });
  },
}));
