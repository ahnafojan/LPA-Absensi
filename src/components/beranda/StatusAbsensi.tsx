import { Text, View } from "react-native";
import {
  AlertCircle,
  CheckCircle2,
  ChevronRight,
  Clock,
} from "lucide-react-native";

import type { AttendanceRecord } from "@/services/attendanceService";
import { colors } from "@/styles/colors";
import { shadows } from "@/styles/shadows";

type StatusAbsensiProps = {
  attendance?: AttendanceRecord | null;
  errorMessage?: string;
  isLoading?: boolean;
};

function formatTime(value?: string | null) {
  if (!value) {
    return "-";
  }

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return "-";
  }

  return `${date.toLocaleTimeString("id-ID", {
    hour: "2-digit",
    hour12: false,
    minute: "2-digit",
    timeZone: "Asia/Jakarta",
  })} WIB`;
}

function getStatusView(attendance?: AttendanceRecord | null) {
  if (!attendance) {
    return {
      borderColor: colors.icon,
      checkIn: "-",
      iconColor: colors.icon,
      iconType: "alert" as const,
      label: "Tidak Ada Jadwal Hari Ini",
      subtitle: "Absensi belum tersedia",
    };
  }

  if (attendance.status === "TERLAMBAT") {
    return {
      borderColor: colors.danger,
      checkIn: formatTime(attendance.checkInAt),
      iconColor: colors.danger,
      iconType: "clock" as const,
      label: "Terlambat",
      subtitle: `Check-in: ${formatTime(attendance.checkInAt)}`,
    };
  }

  if (attendance.status === "BELUM_ABSEN") {
    return {
      borderColor: colors.icon,
      checkIn: "-",
      iconColor: colors.icon,
      iconType: "clock" as const,
      label: "Belum Absen",
      subtitle: attendance.shift?.name ?? "Menunggu check-in",
    };
  }

  if (attendance.status === "IZIN") {
    return {
      borderColor: colors.accent,
      checkIn: "-",
      iconColor: colors.accent,
      iconType: "alert" as const,
      label: "Izin",
      subtitle: attendance.note ?? "Izin hari ini",
    };
  }

  if (attendance.status === "ALFA") {
    return {
      borderColor: colors.danger,
      checkIn: "-",
      iconColor: colors.danger,
      iconType: "alert" as const,
      label: "Alfa",
      subtitle: attendance.note ?? "Tidak ada absensi",
    };
  }

  return {
    borderColor: colors.success,
    checkIn: formatTime(attendance.checkInAt),
    iconColor: colors.success,
    iconType: "check" as const,
    label: "Hadir Tepat Waktu",
    subtitle: `Check-in: ${formatTime(attendance.checkInAt)}`,
  };
}

export function StatusAbsensi({
  attendance,
  errorMessage,
  isLoading = false,
}: StatusAbsensiProps) {
  const status = getStatusView(attendance);
  const Icon =
    status.iconType === "check"
      ? CheckCircle2
      : status.iconType === "clock"
        ? Clock
        : AlertCircle;

  return (
    <View
      className="flex-row items-center rounded-2xl border-l-4 bg-white p-5"
      style={[shadows.card, { borderLeftColor: status.borderColor }]}
    >
      <View className="h-12 w-12 items-center justify-center rounded-full bg-[#EAF7EF]">
        <Icon color={status.iconColor} size={28} strokeWidth={2.6} />
      </View>

      <View className="ml-4 flex-1">
        <Text className="text-[18px] font-bold text-[#111827]">
          {isLoading ? "Memuat status..." : status.label}
        </Text>
        <Text className="mt-1 text-[15px] text-[#4B5563]">
          {errorMessage ?? status.subtitle}
        </Text>
      </View>

      <ChevronRight color="#D1D5DB" size={24} strokeWidth={2.6} />
    </View>
  );
}
