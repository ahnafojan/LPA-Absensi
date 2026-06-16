import {
  getMyAttendanceHistory,
  getMyMonthlyRecap,
  type AttendanceRecord,
  type AttendanceStatusApi,
} from "@/services/attendanceService";

export type RiwayatTipe =
  | "hadir"
  | "terlambat"
  | "izin"
  | "alfa"
  | "belum_absen";

export interface RiwayatItem {
  bulanSingkat: string;
  id: string;
  jamMasuk?: string;
  jamPulang?: string;
  keterangan?: string;
  tanggal: string;
  tipe: RiwayatTipe;
}

export interface RekapBulanan {
  alfa: number;
  belumAbsen: number;
  bulan: string;
  izin: number;
  performa: string;
  terlambat: number;
  totalHadir: number;
}

export type RiwayatDetailParams = {
  page: number;
  pageSize: number;
  status?: AttendanceStatusApi;
};

export type RiwayatDetailResponse = {
  items: RiwayatItem[];
  total: number;
};

const MONTH_SHORT_FORMATTER = new Intl.DateTimeFormat("id-ID", {
  month: "short",
  timeZone: "Asia/Jakarta",
});

function formatTime(value?: string | null) {
  if (!value) {
    return undefined;
  }

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return undefined;
  }

  return date.toLocaleTimeString("id-ID", {
    hour: "2-digit",
    hour12: false,
    minute: "2-digit",
    timeZone: "Asia/Jakarta",
  });
}

function getTanggal(value?: string) {
  if (!value) {
    return new Date().toISOString().slice(0, 10);
  }

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return value.slice(0, 10);
  }

  return date.toISOString().slice(0, 10);
}

function getBulanSingkat(value?: string) {
  const date = value ? new Date(value) : new Date();

  if (Number.isNaN(date.getTime())) {
    return "-";
  }

  return MONTH_SHORT_FORMATTER.format(date).toUpperCase().replace(".", "");
}

function getRiwayatTipe(status?: AttendanceStatusApi): RiwayatTipe {
  if (status === "TERLAMBAT") {
    return "terlambat";
  }

  if (status === "IZIN") {
    return "izin";
  }

  if (status === "ALFA") {
    return "alfa";
  }

  if (status === "BELUM_ABSEN") {
    return "belum_absen";
  }

  return "hadir";
}

function getPerforma(hadir: number, terlambat: number, alfa: number) {
  if (alfa > 0) {
    return "Perlu Perhatian";
  }

  if (terlambat > 2) {
    return "Perlu Perbaikan";
  }

  if (hadir > 0) {
    return "Performa Baik";
  }

  return "Belum ada data";
}

function toRiwayatItem(record: AttendanceRecord, index: number): RiwayatItem {
  return {
    bulanSingkat: getBulanSingkat(record.date),
    id: record.id || `riwayat-${record.date ?? index}`,
    jamMasuk: formatTime(record.checkInAt),
    jamPulang: formatTime(record.checkOutAt),
    keterangan: record.note ?? record.shift?.name ?? undefined,
    tanggal: getTanggal(record.date),
    tipe: getRiwayatTipe(record.status),
  };
}

export async function getRekapBulanan(month: string): Promise<RekapBulanan> {
  const recap = await getMyMonthlyRecap(month);

  return {
    alfa: recap.alfa,
    belumAbsen: recap.belumAbsen,
    bulan: recap.month,
    izin: recap.izin,
    performa: getPerforma(recap.hadir, recap.terlambat, recap.alfa),
    terlambat: recap.terlambat,
    totalHadir: recap.hadir,
  };
}

export async function getRiwayatDetail({
  page,
  pageSize,
  status,
}: RiwayatDetailParams): Promise<RiwayatDetailResponse> {
  const response = await getMyAttendanceHistory({
    page,
    pageSize,
    status,
  });

  return {
    items: response.items.map(toRiwayatItem),
    total: response.total,
  };
}
