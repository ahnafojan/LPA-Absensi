import { ApiRequestError, apiClient, toApiError } from "@/services/apiClient";

type ApiEnvelope<T> = {
  data?: T;
  errors?: Record<string, unknown>;
  message?: string;
  success?: boolean;
};

export type StatusIzin = "menunggu" | "disetujui" | "ditolak";
export type TipeIzin =
  | "sakit"
  | "cuti"
  | "keperluan_pribadi"
  | "duka"
  | "lainnya";

export interface IzinItem {
  id: string;
  tipe: TipeIzin;
  label: string;
  tanggalMulai: string;
  tanggalSelesai?: string | null;
  status: StatusIzin;
  keterangan?: string;
}

export interface StatIzin {
  totalIzin: number;
  sisaCuti: number;
}

export type SubmitIzinPayload = {
  tipe: TipeIzin;
  tanggalMulai: string;
  tanggalSelesai: string;
  keterangan: string;
};

export type GetIzinParams = {
  page: number;
  pageSize: number;
  status?: StatusIzin;
  tipe?: TipeIzin;
};

export type PaginatedIzinResponse<T> = {
  items: T[];
  total: number;
  page: number;
  pageSize: number;
};

export type HrdIzinSummary = {
  menunggu: number;
  disetujuiBulanIni: number;
  ditolakBulanIni: number;
  totalBulanIni: number;
};

export type HrdIzinItem = IzinItem & {
  alasanPenolakan?: string | null;
  approvedAt?: string | null;
  createdAt: string;
  employee: {
    divisi?: {
      name?: string;
    } | string | null;
    id: string;
    jabatan?: {
      name?: string;
    } | string | null;
    name?: string;
    namaLengkap: string;
    nik: string;
    photoUri?: string | null;
    photoUrl?: string | null;
    user?: {
      divisi?: {
        name?: string;
      } | string | null;
      jabatan?: {
        name?: string;
      } | string | null;
      name?: string;
      namaLengkap?: string;
      nik?: string;
      photoUri?: string | null;
      photoUrl?: string | null;
      username?: string;
    } | null;
    username?: string;
  };
};

export type GetHrdIzinParams = GetIzinParams & {
  search?: string;
};

function unwrapApiData<T>(
  responseData: ApiEnvelope<T> | undefined,
  fallbackMessage: string,
): T {
  if (!responseData) {
    throw new ApiRequestError(fallbackMessage);
  }

  if (responseData.success === false) {
    throw new ApiRequestError(responseData.message || fallbackMessage, {
      errors: responseData.errors,
    });
  }

  if (responseData.data === undefined) {
    throw new ApiRequestError(fallbackMessage);
  }

  return responseData.data;
}

function assertApiSuccess(
  responseData: ApiEnvelope<unknown> | undefined,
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
}

export async function getStatIzin(): Promise<StatIzin> {
  try {
    const response =
      await apiClient.get<ApiEnvelope<StatIzin>>("/izin/me/stat");

    return unwrapApiData(response.data, "Gagal mengambil statistik izin");
  } catch (error) {
    throw toApiError(error, "Gagal mengambil statistik izin");
  }
}

export async function getRiwayatIzin({
  page,
  pageSize,
  status,
  tipe,
}: GetIzinParams): Promise<PaginatedIzinResponse<IzinItem>> {
  try {
    const response = await apiClient.get<
      ApiEnvelope<PaginatedIzinResponse<IzinItem>>
    >("/izin/me", {
      params: {
        page,
        limit: pageSize,
        ...(status ? { status } : {}),
        ...(tipe ? { tipe } : {}),
      },
    });

    return unwrapApiData(response.data, "Gagal mengambil riwayat izin");
  } catch (error) {
    throw toApiError(error, "Gagal mengambil riwayat izin");
  }
}

export async function submitIzin(
  payload: SubmitIzinPayload,
): Promise<IzinItem | null> {
  try {
    const response = await apiClient.post<ApiEnvelope<IzinItem | null>>(
      "/izin",
      payload,
    );

    assertApiSuccess(response.data, "Gagal mengajukan izin");

    return response.data.data ?? null;
  } catch (error) {
    throw toApiError(error, "Gagal mengajukan izin");
  }
}

export async function getHrdIzinSummary(): Promise<HrdIzinSummary> {
  try {
    const response =
      await apiClient.get<ApiEnvelope<HrdIzinSummary>>("/izin/hrd/summary");

    return unwrapApiData(response.data, "Gagal mengambil ringkasan izin HRD");
  } catch (error) {
    throw toApiError(error, "Gagal mengambil ringkasan izin HRD");
  }
}

export async function getHrdIzin({
  page,
  pageSize,
  status,
  tipe,
  search,
}: GetHrdIzinParams): Promise<PaginatedIzinResponse<HrdIzinItem>> {
  try {
    const response = await apiClient.get<
      ApiEnvelope<PaginatedIzinResponse<HrdIzinItem>>
    >("/izin/hrd", {
      params: {
        page,
        limit: pageSize,
        ...(status ? { status } : {}),
        ...(tipe ? { tipe } : {}),
        ...(search?.trim() ? { search: search.trim() } : {}),
      },
    });

    return unwrapApiData(response.data, "Gagal mengambil data izin HRD");
  } catch (error) {
    throw toApiError(error, "Gagal mengambil data izin HRD");
  }
}

export async function approveIzin(id: string): Promise<void> {
  try {
    const response = await apiClient.patch<ApiEnvelope<unknown>>(
      `/izin/${id}/approve`,
    );

    assertApiSuccess(response.data, "Gagal menyetujui izin");
  } catch (error) {
    throw toApiError(error, "Gagal menyetujui izin");
  }
}

export async function rejectIzin(
  id: string,
  alasanPenolakan: string,
): Promise<void> {
  try {
    const response = await apiClient.patch<ApiEnvelope<unknown>>(
      `/izin/${id}/reject`,
      { alasanPenolakan },
    );

    assertApiSuccess(response.data, "Gagal menolak izin");
  } catch (error) {
    throw toApiError(error, "Gagal menolak izin");
  }
}
