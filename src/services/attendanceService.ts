import { ApiRequestError, apiClient, toApiError } from "@/services/apiClient";

type ApiEnvelope<T> = {
  data?: T;
  errors?: Record<string, unknown>;
  message?: string;
  success?: boolean;
};

export type AttendanceStatusApi =
  | "HADIR"
  | "TERLAMBAT"
  | "IZIN"
  | "ALFA"
  | "BELUM_ABSEN";

export type TodaySummary = {
  alfa: number;
  belumAbsen: number;
  hadir: number;
  izin: number;
  terlambat: number;
};

export type AttendanceEmployee = {
  divisi?: {
    id?: string;
    name?: string;
  } | string | null;
  id?: string;
  jabatan?: {
    id?: string;
    name?: string;
  } | string | null;
  name?: string;
  namaLengkap?: string;
  nik?: string;
  photoUri?: string | null;
  photoUrl?: string | null;
  username?: string;
  user?: {
    divisi?: {
      id?: string;
      name?: string;
    } | string | null;
    jabatan?: {
      id?: string;
      name?: string;
    } | string | null;
    name?: string;
    namaLengkap?: string;
    nik?: string;
    photoUri?: string | null;
    photoUrl?: string | null;
    username?: string;
  } | null;
};

export type AttendanceShift = {
  endTime?: string;
  id?: string;
  name?: string;
  startTime?: string;
};

export type AttendanceRecord = {
  checkInAt?: string | null;
  checkOutAt?: string | null;
  date?: string;
  employee?: AttendanceEmployee | null;
  id?: string;
  lateMinutes?: number;
  note?: string | null;
  shift?: AttendanceShift | null;
  status?: AttendanceStatusApi;
};

export type RealtimeAttendanceParams = {
  divisionId?: string;
  page: number;
  pageSize: number;
  search?: string;
  shiftId?: string;
  status?: AttendanceStatusApi;
};

export type MyAttendanceHistoryParams = {
  page: number;
  pageSize: number;
  status?: AttendanceStatusApi;
};

export type PaginatedAttendanceResponse = {
  items: AttendanceRecord[];
  page: number;
  pageSize: number;
  total: number;
};

export type MyMonthlyRecap = TodaySummary & {
  month: string;
};

const ATTENDANCE_ARRAY_KEYS = [
  "items",
  "attendance",
  "attendances",
  "data",
  "rows",
  "results",
  "records",
];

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

  return responseData.data as T;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

function getNumberField(
  record: Record<string, unknown> | undefined,
  keys: string[],
) {
  if (!record) {
    return undefined;
  }

  for (const key of keys) {
    const value = record[key];

    if (typeof value === "number" && Number.isFinite(value)) {
      return value;
    }

    if (typeof value === "string" && value.trim()) {
      const parsedValue = Number(value);

      if (Number.isFinite(parsedValue)) {
        return parsedValue;
      }
    }
  }

  return undefined;
}

function getNestedRecord(
  record: Record<string, unknown>,
  keys: string[],
): Record<string, unknown> | undefined {
  for (const key of keys) {
    const value = record[key];

    if (isRecord(value)) {
      return value;
    }
  }

  return undefined;
}

function findAttendanceArray(payload: unknown) {
  if (Array.isArray(payload)) {
    return payload as AttendanceRecord[];
  }

  if (!isRecord(payload)) {
    return [];
  }

  for (const key of ATTENDANCE_ARRAY_KEYS) {
    const value = payload[key];

    if (Array.isArray(value)) {
      return value as AttendanceRecord[];
    }
  }

  return [];
}

function normalizePaginatedAttendance(
  responseData: ApiEnvelope<unknown> | unknown,
  requestedPage: number,
  requestedPageSize: number,
): PaginatedAttendanceResponse {
  if (!responseData) {
    throw new ApiRequestError("Gagal mengambil data kehadiran");
  }

  if (isRecord(responseData) && responseData.success === false) {
    throw new ApiRequestError(
      typeof responseData.message === "string"
        ? responseData.message
        : "Gagal mengambil data kehadiran",
      {
        errors: isRecord(responseData.errors) ? responseData.errors : undefined,
      },
    );
  }

  const payload =
    isRecord(responseData) && "data" in responseData
      ? responseData.data
      : responseData;
  const allItems = findAttendanceArray(payload);
  const payloadRecord = isRecord(payload) ? payload : undefined;
  const responseRecord = isRecord(responseData) ? responseData : undefined;
  const metaRecord = payloadRecord
    ? getNestedRecord(payloadRecord, ["pagination", "meta"]) ?? payloadRecord
    : undefined;
  const envelopeMetaRecord = responseRecord
    ? getNestedRecord(responseRecord, ["pagination", "meta"])
    : undefined;
  const metadata = metaRecord ?? envelopeMetaRecord ?? responseRecord;
  const metadataPage = getNumberField(metadata, ["page", "currentPage"]);
  const metadataPageSize = getNumberField(metadata, [
    "limit",
    "pageSize",
    "perPage",
    "take",
  ]);
  const metadataTotal = getNumberField(metadata, [
    "total",
    "totalItems",
    "totalData",
    "count",
  ]);
  const shouldPaginateLocally =
    metadataTotal === undefined && allItems.length > requestedPageSize;
  const localStartIndex = (requestedPage - 1) * requestedPageSize;
  const items = shouldPaginateLocally
    ? allItems.slice(localStartIndex, localStartIndex + requestedPageSize)
    : allItems;

  return {
    items,
    page: metadataPage ?? requestedPage,
    pageSize: metadataPageSize ?? requestedPageSize,
    total: metadataTotal ?? allItems.length,
  };
}

function normalizeSummary(summary: TodaySummary | undefined | null): TodaySummary {
  return {
    alfa: summary?.alfa ?? 0,
    belumAbsen: summary?.belumAbsen ?? 0,
    hadir: summary?.hadir ?? 0,
    izin: summary?.izin ?? 0,
    terlambat: summary?.terlambat ?? 0,
  };
}

export async function getTodaySummary(): Promise<TodaySummary> {
  try {
    const response =
      await apiClient.get<ApiEnvelope<TodaySummary>>(
        "/attendance/today/summary",
      );

    return normalizeSummary(
      unwrapApiData(response.data, "Gagal mengambil ringkasan kehadiran"),
    );
  } catch (error) {
    throw toApiError(error, "Gagal mengambil ringkasan kehadiran");
  }
}

export async function getRealtimeAttendance({
  divisionId,
  page,
  pageSize,
  search,
  shiftId,
  status,
}: RealtimeAttendanceParams): Promise<PaginatedAttendanceResponse> {
  try {
    const response = await apiClient.get<ApiEnvelope<unknown> | unknown>(
      "/attendance/realtime",
      {
        params: {
          limit: pageSize,
          page,
          ...(divisionId ? { divisionId } : {}),
          ...(search?.trim() ? { search: search.trim() } : {}),
          ...(shiftId ? { shiftId } : {}),
          ...(status ? { status } : {}),
        },
      },
    );

    return normalizePaginatedAttendance(response.data, page, pageSize);
  } catch (error) {
    throw toApiError(error, "Gagal mengambil data kehadiran");
  }
}

export async function getMyTodayAttendance(): Promise<AttendanceRecord | null> {
  try {
    const response =
      await apiClient.get<ApiEnvelope<AttendanceRecord | null>>(
        "/attendance/me/today",
      );

    return unwrapApiData(response.data, "Gagal mengambil status absensi");
  } catch (error) {
    throw toApiError(error, "Gagal mengambil status absensi");
  }
}

export async function getMyAttendanceHistory({
  page,
  pageSize,
  status,
}: MyAttendanceHistoryParams): Promise<PaginatedAttendanceResponse> {
  try {
    const response = await apiClient.get<ApiEnvelope<unknown> | unknown>(
      "/attendance/me/history",
      {
        params: {
          limit: pageSize,
          page,
          ...(status ? { status } : {}),
        },
      },
    );

    return normalizePaginatedAttendance(response.data, page, pageSize);
  } catch (error) {
    throw toApiError(error, "Gagal mengambil riwayat absensi");
  }
}

export async function getMyMonthlyRecap(month: string): Promise<MyMonthlyRecap> {
  try {
    const response = await apiClient.get<ApiEnvelope<MyMonthlyRecap>>(
      "/attendance/me/recap",
      {
        params: {
          month,
        },
      },
    );

    const recap = unwrapApiData(response.data, "Gagal mengambil rekap absensi");

    return {
      month: recap.month ?? month,
      ...normalizeSummary(recap),
    };
  } catch (error) {
    throw toApiError(error, "Gagal mengambil rekap absensi");
  }
}
