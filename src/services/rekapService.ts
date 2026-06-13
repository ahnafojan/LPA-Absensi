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
  ];
}
