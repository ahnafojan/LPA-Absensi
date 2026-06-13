export interface RiwayatItem {
  id: string;
  tanggal: string;
  bulanSingkat: string;
  tipe: "hadir" | "terlambat" | "izin" | "alfa";
  jamMasuk?: string;
  jamPulang?: string;
  keterangan?: string;
}

export interface RekapBulanan {
  bulan: string;
  totalHadir: number;
  terlambat: number;
  izin: number;
  performa: string;
}

export async function getRekapBulanan(): Promise<RekapBulanan> {
  // TODO: ganti dengan axios.get('/api/rekap') saat backend siap
  await new Promise<void>((resolve) => {
    setTimeout(resolve, 300);
  });

  return {
    bulan: "Oktober 2025",
    totalHadir: 22,
    terlambat: 2,
    izin: 1,
    performa: "Performa Sangat Baik",
  };
}

export async function getRiwayatDetail(): Promise<RiwayatItem[]> {
  // TODO: ganti dengan axios.get('/api/rekap') saat backend siap
  await new Promise<void>((resolve) => {
    setTimeout(resolve, 300);
  });

  return [
    {
      id: "riwayat-1",
      tanggal: "2025-10-03",
      bulanSingkat: "OKT",
      tipe: "hadir",
      jamMasuk: "07:15",
      jamPulang: "16:00",
    },
    {
      id: "riwayat-2",
      tanggal: "2025-10-02",
      bulanSingkat: "OKT",
      tipe: "terlambat",
      jamMasuk: "08:05",
      jamPulang: "16:00",
    },
    {
      id: "riwayat-3",
      tanggal: "2025-10-01",
      bulanSingkat: "OKT",
      tipe: "hadir",
      jamMasuk: "07:22",
      jamPulang: "16:05",
    },
    {
      id: "riwayat-4",
      tanggal: "2025-09-30",
      bulanSingkat: "SEP",
      tipe: "izin",
      keterangan: "Urusan Keluarga",
    },
    {
      id: "riwayat-5",
      tanggal: "2025-09-29",
      bulanSingkat: "SEP",
      tipe: "hadir",
      jamMasuk: "07:10",
      jamPulang: "16:02",
    },
    {
      id: "riwayat-6",
      tanggal: "2025-09-28",
      bulanSingkat: "SEP",
      tipe: "alfa",
      keterangan: "Tidak ada absensi",
    },
    {
      id: "riwayat-7",
      tanggal: "2025-09-27",
      bulanSingkat: "SEP",
      tipe: "hadir",
      jamMasuk: "07:05",
      jamPulang: "16:00",
    },
    {
      id: "riwayat-8",
      tanggal: "2025-09-26",
      bulanSingkat: "SEP",
      tipe: "terlambat",
      jamMasuk: "08:12",
      jamPulang: "16:08",
    },
    {
      id: "riwayat-9",
      tanggal: "2025-09-25",
      bulanSingkat: "SEP",
      tipe: "hadir",
      jamMasuk: "07:18",
      jamPulang: "16:01",
    },
    {
      id: "riwayat-10",
      tanggal: "2025-09-24",
      bulanSingkat: "SEP",
      tipe: "izin",
      keterangan: "Sakit",
    },
    {
      id: "riwayat-11",
      tanggal: "2025-09-23",
      bulanSingkat: "SEP",
      tipe: "hadir",
      jamMasuk: "07:00",
      jamPulang: "16:00",
    },
    {
      id: "riwayat-12",
      tanggal: "2025-09-22",
      bulanSingkat: "SEP",
      tipe: "terlambat",
      jamMasuk: "08:03",
      jamPulang: "16:10",
    },
    {
      id: "riwayat-13",
      tanggal: "2025-09-21",
      bulanSingkat: "SEP",
      tipe: "hadir",
      jamMasuk: "07:08",
      jamPulang: "16:04",
    },
    {
      id: "riwayat-14",
      tanggal: "2025-09-20",
      bulanSingkat: "SEP",
      tipe: "hadir",
      jamMasuk: "07:12",
      jamPulang: "16:00",
    },
  ];
}
