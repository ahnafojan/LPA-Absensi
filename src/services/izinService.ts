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
    {
      id: "izin-5",
      tipe: "cuti",
      label: "Cuti Tahunan",
      tanggalMulai: "21 Jun 2023",
      tanggalSelesai: "22 Jun 2023",
      status: "menunggu",
    },
    {
      id: "izin-6",
      tipe: "lainnya",
      label: "Izin Lainnya",
      tanggalMulai: "10 Jun 2023",
      status: "disetujui",
    },
    {
      id: "izin-7",
      tipe: "sakit",
      label: "Izin Sakit",
      tanggalMulai: "02 Jun 2023",
      tanggalSelesai: "03 Jun 2023",
      status: "ditolak",
    },
    {
      id: "izin-8",
      tipe: "keperluan_pribadi",
      label: "Izin Keperluan Pribadi",
      tanggalMulai: "18 Mei 2023",
      status: "disetujui",
    },
    {
      id: "izin-9",
      tipe: "cuti",
      label: "Cuti Tahunan",
      tanggalMulai: "08 Mei 2023",
      tanggalSelesai: "10 Mei 2023",
      status: "disetujui",
    },
    {
      id: "izin-10",
      tipe: "duka",
      label: "Izin Duka",
      tanggalMulai: "25 Apr 2023",
      tanggalSelesai: "26 Apr 2023",
      status: "menunggu",
    },
    {
      id: "izin-11",
      tipe: "sakit",
      label: "Izin Sakit",
      tanggalMulai: "11 Apr 2023",
      status: "disetujui",
    },
    {
      id: "izin-12",
      tipe: "lainnya",
      label: "Izin Lainnya",
      tanggalMulai: "28 Mar 2023",
      status: "ditolak",
    },
    {
      id: "izin-13",
      tipe: "cuti",
      label: "Cuti Tahunan",
      tanggalMulai: "14 Mar 2023",
      tanggalSelesai: "15 Mar 2023",
      status: "disetujui",
    },
    {
      id: "izin-14",
      tipe: "keperluan_pribadi",
      label: "Izin Keperluan Pribadi",
      tanggalMulai: "03 Mar 2023",
      status: "menunggu",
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
