import { ApiRequestError, apiClient, toApiError } from "@/services/apiClient";

type ApiEnvelope<T> = {
  data?: T;
  errors?: Record<string, unknown>;
  message?: string;
  success?: boolean;
};

export type CreateEmployeePayload = {
  divisiId?: string;
  divisiName?: string;
  jabatanId?: string;
  jabatanName?: string;
  namaLengkap: string;
  nik: string;
  password: string;
  status?: string;
  username: string;
};

export type EmployeeReference = {
  id?: string;
  name?: string;
};

export type CreatedEmployee = {
  createdAt?: string;
  divisi?: EmployeeReference | string | null;
  id?: string;
  jabatan?: EmployeeReference | string | null;
  namaLengkap?: string;
  name?: string;
  nik?: string;
  photoUri?: string | null;
  photoUrl?: string | null;
  status?: string | null;
  updatedAt?: string;
  username?: string;
  user?: {
    divisi?: EmployeeReference | string | null;
    id?: string;
    isActive?: boolean;
    jabatan?: EmployeeReference | string | null;
    name?: string;
    namaLengkap?: string;
    nik?: string;
    photoUri?: string | null;
    photoUrl?: string | null;
    role?: string;
    username?: string;
  } | null;
};

export type GetEmployeesParams = {
  page: number;
  pageSize: number;
  search?: string;
};

export type GetEmployeesResponse = {
  employees: CreatedEmployee[];
  page: number;
  pageSize: number;
  total: number;
};

const EMPLOYEE_ARRAY_KEYS = [
  "items",
  "employees",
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

  if (responseData.data === undefined) {
    throw new ApiRequestError(fallbackMessage, {
      errors: responseData.errors,
    });
  }

  return responseData.data;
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

function findEmployeeArray(payload: unknown) {
  if (Array.isArray(payload)) {
    return payload as CreatedEmployee[];
  }

  if (!isRecord(payload)) {
    return [];
  }

  for (const key of EMPLOYEE_ARRAY_KEYS) {
    const value = payload[key];

    if (Array.isArray(value)) {
      return value as CreatedEmployee[];
    }
  }

  return [];
}

function normalizeEmployeesResponse(
  responseData: ApiEnvelope<unknown> | unknown,
  requestedPage: number,
  requestedPageSize: number,
): GetEmployeesResponse {
  if (!responseData) {
    throw new ApiRequestError("Gagal mengambil data karyawan");
  }

  if (isRecord(responseData) && responseData.success === false) {
    throw new ApiRequestError(
      typeof responseData.message === "string"
        ? responseData.message
        : "Gagal mengambil data karyawan",
      {
        errors: isRecord(responseData.errors) ? responseData.errors : undefined,
      },
    );
  }

  const payload =
    isRecord(responseData) && "data" in responseData
      ? responseData.data
      : responseData;
  const allEmployees = findEmployeeArray(payload);
  const payloadRecord = isRecord(payload) ? payload : undefined;
  const responseRecord = isRecord(responseData) ? responseData : undefined;
  const metaRecord = payloadRecord
    ? getNestedRecord(payloadRecord, ["meta", "pagination"]) ?? payloadRecord
    : undefined;
  const envelopeMetaRecord = responseRecord
    ? getNestedRecord(responseRecord, ["meta", "pagination"])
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
    metadataTotal === undefined && allEmployees.length > requestedPageSize;
  const localStartIndex = (requestedPage - 1) * requestedPageSize;
  const employees = shouldPaginateLocally
    ? allEmployees.slice(localStartIndex, localStartIndex + requestedPageSize)
    : allEmployees;
  const page = metadataPage ?? requestedPage;
  const pageSize = metadataPageSize ?? requestedPageSize;
  const total = metadataTotal ?? allEmployees.length;

  return {
    employees,
    page,
    pageSize,
    total,
  };
}

export async function createEmployee(
  payload: CreateEmployeePayload,
): Promise<CreatedEmployee> {
  try {
    const response = await apiClient.post<ApiEnvelope<CreatedEmployee>>(
      "/employees",
      payload,
    );

    return unwrapApiData(response.data, "Gagal menambahkan karyawan");
  } catch (error) {
    throw toApiError(error, "Gagal menambahkan karyawan");
  }
}

export async function getEmployees({
  page,
  pageSize,
  search,
}: GetEmployeesParams): Promise<GetEmployeesResponse> {
  try {
    const response = await apiClient.get<ApiEnvelope<unknown> | unknown>(
      "/employees",
      {
        params: {
          limit: pageSize,
          page,
          ...(search?.trim() ? { search: search.trim() } : {}),
        },
      },
    );

    return normalizeEmployeesResponse(response.data, page, pageSize);
  } catch (error) {
    throw toApiError(error, "Gagal mengambil data karyawan");
  }
}
