import * as SecureStore from "expo-secure-store";

import type { AuthRole, AuthUser, LoginResponse } from "@/services/authService";

const TOKEN_KEY = "lpa.auth.token";
const REFRESH_TOKEN_KEY = "lpa.auth.refreshToken";
const ROLE_KEY = "lpa.auth.role";
const USER_KEY = "lpa.auth.user";

export type StoredAuthSession = LoginResponse;

export async function getStoredToken() {
  return SecureStore.getItemAsync(TOKEN_KEY);
}

export async function getStoredRefreshToken() {
  return SecureStore.getItemAsync(REFRESH_TOKEN_KEY);
}

export async function saveAuthTokens(tokens: {
  refreshToken: string;
  token: string;
}) {
  await Promise.all([
    SecureStore.setItemAsync(TOKEN_KEY, tokens.token),
    SecureStore.setItemAsync(REFRESH_TOKEN_KEY, tokens.refreshToken),
  ]);
}

export async function saveAuthSession(session: StoredAuthSession) {
  await Promise.all([
    SecureStore.setItemAsync(TOKEN_KEY, session.token),
    SecureStore.setItemAsync(REFRESH_TOKEN_KEY, session.refreshToken),
    SecureStore.setItemAsync(ROLE_KEY, session.role),
    SecureStore.setItemAsync(USER_KEY, JSON.stringify(session.user)),
  ]);
}

export async function loadAuthSession(): Promise<StoredAuthSession | null> {
  const [token, refreshToken, role, userJson] = await Promise.all([
    SecureStore.getItemAsync(TOKEN_KEY),
    SecureStore.getItemAsync(REFRESH_TOKEN_KEY),
    SecureStore.getItemAsync(ROLE_KEY),
    SecureStore.getItemAsync(USER_KEY),
  ]);

  if (!token || !refreshToken || !role || !userJson) {
    return null;
  }

  if (role !== "hrd" && role !== "karyawan") {
    await clearAuthSession();
    return null;
  }

  try {
    return {
      refreshToken,
      role: role as AuthRole,
      token,
      user: JSON.parse(userJson) as AuthUser,
    };
  } catch {
    await clearAuthSession();
    return null;
  }
}

export async function clearAuthSession() {
  await Promise.all([
    SecureStore.deleteItemAsync(TOKEN_KEY),
    SecureStore.deleteItemAsync(REFRESH_TOKEN_KEY),
    SecureStore.deleteItemAsync(ROLE_KEY),
    SecureStore.deleteItemAsync(USER_KEY),
  ]);
}
