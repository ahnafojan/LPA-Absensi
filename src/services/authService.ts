import axios from "axios";

import { ApiRequestError, apiClient, toApiError } from "@/services/apiClient";
import { API_BASE_URL } from "@/services/apiConfig";

export type AuthRole = "karyawan" | "hrd";

export interface AuthUser {
  divisi: string;
  id: string;
  jabatan: string;
  name: string;
  nik: string;
  photoUri: string | null;
  username: string;
}

export interface LoginResponse {
  refreshToken: string;
  role: AuthRole;
  token: string;
  user: AuthUser;
}

export interface CurrentUserResponse {
  role?: AuthRole;
  user: AuthUser;
}

export interface RefreshTokenResponse {
  refreshToken: string;
  token: string;
}

type ApiEnvelope<T> = {
  data?: T;
  errors?: Record<string, unknown>;
  message?: string;
  success?: boolean;
};

type LoginPayload = {
  refreshToken?: unknown;
  role?: unknown;
  token?: unknown;
  user?: unknown;
};

type CurrentUserPayload = {
  role?: unknown;
  user?: unknown;
};

type RefreshTokenPayload = {
  refreshToken?: unknown;
  token?: unknown;
};

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

function unwrapApiData<T>(
  responseData: ApiEnvelope<T> | undefined,
  fallbackMessage: string,
) {
  if (!responseData) {
    throw new ApiRequestError(fallbackMessage);
  }

  if (responseData.success === false) {
    throw new ApiRequestError(responseData.message || fallbackMessage, {
      errors: responseData.errors,
    });
  }

  if (responseData.data === undefined) {
    throw new ApiRequestError(fallbackMessage, {
      errors: responseData.errors,
    });
  }

  return responseData.data;
}

function getStringField(record: Record<string, unknown>, key: string) {
  const value = record[key];

  if (typeof value === "string") {
    return value;
  }

  if (typeof value === "number") {
    return String(value);
  }

  return "";
}

export function normalizeAuthRole(role: unknown): AuthRole {
  const normalizedRole = String(role ?? "").trim().toLowerCase();

  if (normalizedRole === "hrd") {
    return "hrd";
  }

  if (normalizedRole === "karyawan") {
    return "karyawan";
  }

  throw new ApiRequestError("Role akun tidak dikenali");
}

function sanitizeUser(rawUser: unknown): AuthUser {
  if (!isRecord(rawUser)) {
    throw new ApiRequestError("Data user dari server tidak valid");
  }

  const username = getStringField(rawUser, "username");
  const name = getStringField(rawUser, "name") || username || "User";
  const photoUri = rawUser.photoUri;

  return {
    divisi: getStringField(rawUser, "divisi"),
    id: getStringField(rawUser, "id"),
    jabatan: getStringField(rawUser, "jabatan"),
    name,
    nik: getStringField(rawUser, "nik"),
    photoUri: typeof photoUri === "string" ? photoUri : null,
    username,
  };
}

function normalizeLoginPayload(payload: LoginPayload): LoginResponse {
  if (!isRecord(payload)) {
    throw new ApiRequestError("Data login dari server tidak valid");
  }

  if (typeof payload.token !== "string") {
    throw new ApiRequestError("Token login tidak diterima dari server");
  }

  if (typeof payload.refreshToken !== "string") {
    throw new ApiRequestError("Refresh token tidak diterima dari server");
  }

  return {
    refreshToken: payload.refreshToken,
    role: normalizeAuthRole(payload.role),
    token: payload.token,
    user: sanitizeUser(payload.user),
  };
}

function normalizeCurrentUserPayload(
  payload: CurrentUserPayload | Record<string, unknown>,
): CurrentUserResponse {
  if (!isRecord(payload)) {
    throw new ApiRequestError("Data profil dari server tidak valid");
  }

  const userPayload = isRecord(payload.user) ? payload.user : payload;

  return {
    role: payload.role ? normalizeAuthRole(payload.role) : undefined,
    user: sanitizeUser(userPayload),
  };
}

function normalizeRefreshTokenPayload(
  payload: RefreshTokenPayload,
  currentRefreshToken: string,
): RefreshTokenResponse {
  if (!isRecord(payload)) {
    throw new ApiRequestError("Data refresh token dari server tidak valid");
  }

  if (typeof payload.token !== "string") {
    throw new ApiRequestError("Refresh token gagal, silakan login kembali");
  }

  return {
    refreshToken:
      typeof payload.refreshToken === "string"
        ? payload.refreshToken
        : currentRefreshToken,
    token: payload.token,
  };
}

export async function loginService(
  username: string,
  password: string,
): Promise<LoginResponse> {
  try {
    const response = await apiClient.post<ApiEnvelope<LoginPayload>>(
      "/auth/login",
      {
        password,
        username,
      },
    );

    return normalizeLoginPayload(
      unwrapApiData(response.data, "Login gagal"),
    );
  } catch (error) {
    throw toApiError(error, "Login gagal");
  }
}

export async function getCurrentUserService(): Promise<CurrentUserResponse> {
  try {
    const response =
      await apiClient.get<ApiEnvelope<CurrentUserPayload>>("/auth/me");

    return normalizeCurrentUserPayload(
      unwrapApiData(response.data, "Gagal mengambil profil user"),
    );
  } catch (error) {
    throw toApiError(error, "Gagal mengambil profil user");
  }
}

export async function refreshTokenService(
  refreshToken: string,
): Promise<RefreshTokenResponse> {
  try {
    const response = await apiClient.post<ApiEnvelope<RefreshTokenPayload>>(
      "/auth/refresh",
      { refreshToken },
    );

    return normalizeRefreshTokenPayload(
      unwrapApiData(response.data, "Refresh token gagal"),
      refreshToken,
    );
  } catch (error) {
    throw toApiError(error, "Refresh token gagal");
  }
}

export async function logoutService(
  refreshToken?: string,
  accessToken?: string,
): Promise<void> {
  try {
    const response = await axios.post<ApiEnvelope<unknown>>(
      `${API_BASE_URL}/auth/logout`,
      refreshToken ? { refreshToken } : undefined,
      {
        headers: {
          Accept: "application/json",
          Authorization: accessToken ? `Bearer ${accessToken}` : undefined,
          "Content-Type": "application/json",
        },
        timeout: 15000,
      },
    );

    if (response.data.success === false) {
      throw new ApiRequestError(response.data.message || "Logout gagal", {
        errors: response.data.errors,
      });
    }
  } catch (error) {
    throw toApiError(error, "Logout gagal");
  }
}
