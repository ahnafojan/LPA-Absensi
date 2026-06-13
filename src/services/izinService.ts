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
  tanggalSelesai?: string;
  status: StatusIzin;
}

export interface StatIzin {
  totalIzin: number;
  sisaCuti: number;
}

export async function getStatIzin(): Promise<StatIzin> {
  // TODO: ganti dengan axios call saat backend siap
  await new Promise<void>((resolve) => {
    setTimeout(resolve, 300);
  });

  return {
    totalIzin: 12,
    sisaCuti: 4,
  };
}

export async function getRiwayatIzin(): Promise<IzinItem[]> {
  // TODO: ganti dengan axios call saat backend siap
  await new Promise<void>((resolve) => {
    setTimeout(resolve, 300);
  });

  return [
    {
      id: "izin-1",
      tipe: "sakit",
      label: "Izin Sakit",
      tanggalMulai: "12 Okt 2023",
      tanggalSelesai: "13 Okt 2023",
      status: "menunggu",
    },
    {
      id: "izin-2",
      tipe: "cuti",
      label: "Cuti Tahunan",
      tanggalMulai: "05 Sep 2023",
      tanggalSelesai: "07 Sep 2023",
      status: "disetujui",
    },
    {
      id: "izin-3",
      tipe: "keperluan_pribadi",
      label: "Izin Keperluan Pribadi",
      tanggalMulai: "20 Agu 2023",
      status: "ditolak",
    },
    {
      id: "izin-4",
      tipe: "duka",
      label: "Izin Duka",
      tanggalMulai: "15 Jul 2023",
      tanggalSelesai: "17 Jul 2023",
      status: "disetujui",
    },
  ];
}

export async function submitIzin(
  data: Omit<IzinItem, "id" | "status">,
): Promise<void> {
  // TODO: ganti dengan axios call saat backend siap
  await new Promise<void>((resolve) => {
    setTimeout(resolve, 300);
  });

  void data;
}
