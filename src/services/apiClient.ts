import axios, {
  type AxiosError,
  type InternalAxiosRequestConfig,
} from "axios";

import { API_BASE_URL } from "@/services/apiConfig";
import {
  clearAuthSession,
  getStoredRefreshToken,
  getStoredToken,
  saveAuthTokens,
} from "@/services/authStorage";

type ApiErrorBody = {
  errors?: Record<string, unknown>;
  message?: string;
  success?: boolean;
};

type ApiResponse<T> = ApiErrorBody & {
  data?: T;
};

type RefreshTokenPayload = {
  refreshToken?: unknown;
  token?: unknown;
};

type RetriableRequestConfig = InternalAxiosRequestConfig & {
  _retry?: boolean;
};

export class ApiRequestError extends Error {
  errors?: Record<string, unknown>;
  status?: number;

  constructor(
    message: string,
    options?: { errors?: Record<string, unknown>; status?: number },
  ) {
    super(message);
    this.name = "ApiRequestError";
    this.errors = options?.errors;
    this.status = options?.status;
  }
}

export const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    Accept: "application/json",
    "Content-Type": "application/json",
  },
  timeout: 15000,
});

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

function isOpenAuthEndpoint(url?: string) {
  return Boolean(
    url?.includes("/auth/login") || url?.includes("/auth/refresh"),
  );
}

function getFirstErrorMessage(errors?: Record<string, unknown>) {
  if (!errors) {
    return undefined;
  }

  for (const value of Object.values(errors)) {
    if (typeof value === "string" && value.trim()) {
      return value;
    }

    if (Array.isArray(value)) {
      const firstMessage = value.find(
        (item): item is string => typeof item === "string" && item.trim() !== "",
      );

      if (firstMessage) {
        return firstMessage;
      }
    }
  }

  return undefined;
}

function formatApiMessage(data: ApiErrorBody | undefined, fallback: string) {
  const message = data?.message?.trim() || fallback;
  const firstErrorMessage = getFirstErrorMessage(data?.errors);

  if (!firstErrorMessage || firstErrorMessage === message) {
    return message;
  }

  return `${message}: ${firstErrorMessage}`;
}

function getRefreshPayload(
  responseData: ApiResponse<RefreshTokenPayload>,
): unknown {
  if (responseData.success === false) {
    throw new ApiRequestError(
      formatApiMessage(responseData, "Sesi berakhir, silakan login kembali"),
      { errors: responseData.errors },
    );
  }

  return responseData.data ?? responseData;
}

async function requestNewAccessToken(refreshToken: string) {
  const response = await axios.post<ApiResponse<RefreshTokenPayload>>(
    `${API_BASE_URL}/auth/refresh`,
    { refreshToken },
    {
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
      },
      timeout: 15000,
    },
  );
  const payload = getRefreshPayload(response.data);

  if (!isRecord(payload) || typeof payload.token !== "string") {
    throw new ApiRequestError("Refresh token gagal, silakan login kembali");
  }

  return {
    refreshToken:
      typeof payload.refreshToken === "string"
        ? payload.refreshToken
        : refreshToken,
    token: payload.token,
  };
}

apiClient.interceptors.request.use(async (config) => {
  if (isOpenAuthEndpoint(config.url)) {
    return config;
  }

  const token = await getStoredToken();

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

apiClient.interceptors.response.use(
  (response) => response,
  async (error: AxiosError<ApiErrorBody>) => {
    const originalRequest = error.config as RetriableRequestConfig | undefined;

    if (
      error.response?.status !== 401 ||
      !originalRequest ||
      originalRequest._retry ||
      isOpenAuthEndpoint(originalRequest.url)
    ) {
      return Promise.reject(error);
    }

    const refreshToken = await getStoredRefreshToken();

    if (!refreshToken) {
      return Promise.reject(error);
    }

    originalRequest._retry = true;

    try {
      const nextTokens = await requestNewAccessToken(refreshToken);
      await saveAuthTokens(nextTokens);
      originalRequest.headers.Authorization = `Bearer ${nextTokens.token}`;

      return apiClient(originalRequest);
    } catch (refreshError) {
      await clearAuthSession();
      return Promise.reject(refreshError);
    }
  },
);

export function toApiError(error: unknown, fallbackMessage: string) {
  if (error instanceof ApiRequestError) {
    return error;
  }

  if (axios.isAxiosError<ApiErrorBody>(error)) {
    return new ApiRequestError(
      formatApiMessage(error.response?.data, fallbackMessage),
      {
        errors: error.response?.data?.errors,
        status: error.response?.status,
      },
    );
  }

  if (error instanceof Error) {
    return new ApiRequestError(error.message || fallbackMessage);
  }

  return new ApiRequestError(fallbackMessage);
}
