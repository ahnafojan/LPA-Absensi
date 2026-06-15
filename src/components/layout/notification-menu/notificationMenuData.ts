import {
  Bell,
  CalendarDays,
  CircleCheck,
  ClipboardList,
  Clock,
  FileText,
  ShieldCheck,
  UsersRound,
} from "lucide-react-native";

import type { AuthRole } from "@/services/authService";

import type { NotificationItem } from "./notificationMenu.types";

export function getRoleNotifications(
  role: AuthRole | null,
): NotificationItem[] {
  if (role === "hrd") {
    return [
      {
        description: "Pengajuan terbaru dari Produksi dan Logistik perlu dicek.",
        icon: ClipboardList,
        id: "hrd-izin-1",
        time: "Baru saja",
        title: "15 izin menunggu validasi",
        tone: "warning",
        unread: true,
      },
      {
        description: "Mayoritas keterlambatan tercatat pada shift pagi.",
        icon: Clock,
        id: "hrd-attendance-1",
        time: "08.12",
        title: "42 karyawan terlambat",
        tone: "danger",
        unread: true,
      },
      {
        description: "Rekap absensi hari ini sudah dapat ditinjau.",
        icon: FileText,
        id: "hrd-report-1",
        time: "07.45",
        title: "Laporan harian siap",
        tone: "primary",
        unread: false,
      },
      {
        description: "3 perubahan profil menunggu sinkronisasi backend.",
        icon: UsersRound,
        id: "hrd-employee-1",
        time: "Kemarin",
        title: "Data karyawan diperbarui",
        tone: "success",
        unread: false,
      },
    ];
  }

  return [
    {
      description: "Anda masuk shift pagi pukul 07.00 WIB.",
      icon: CalendarDays,
      id: "employee-schedule-1",
      time: "Baru saja",
      title: "Shift besok diperbarui",
      tone: "primary",
      unread: true,
    },
    {
      description: "Izin sakit tanggal 12 Juni 2026 sudah divalidasi HRD.",
      icon: CircleCheck,
      id: "employee-permit-1",
      time: "10.30",
      title: "Pengajuan izin disetujui",
      tone: "success",
      unread: true,
    },
    {
      description: "Absensi pulang tersedia setelah jam kerja selesai.",
      icon: Bell,
      id: "employee-attendance-1",
      time: "Kemarin",
      title: "Jangan lupa absen pulang",
      tone: "warning",
      unread: false,
    },
    {
      description: "Login terakhir tercatat dari perangkat aktif Anda.",
      icon: ShieldCheck,
      id: "employee-system-1",
      time: "2 hari lalu",
      title: "Akun berhasil diamankan",
      tone: "primary",
      unread: false,
    },
  ];
}
