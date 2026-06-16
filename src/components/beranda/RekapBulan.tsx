import { Pressable, Text, View } from "react-native";
import { router, type Href } from "expo-router";
import {
  CalendarCheck2,
  CalendarX2,
  Clock3,
  FileText,
} from "lucide-react-native";

import type { MyMonthlyRecap } from "@/services/attendanceService";
import { colors } from "@/styles/colors";
import { shadows } from "@/styles/shadows";

interface RekapItem {
  label: string;
  value: number;
  color: string;
}

const REKAP_DETAIL_HREF = "/(karyawan)/rekap" as Href;

type RekapBulanProps = {
  errorMessage?: string;
  isLoading?: boolean;
  recap?: MyMonthlyRecap | null;
};

export function RekapBulan({
  errorMessage,
  isLoading = false,
  recap,
}: RekapBulanProps) {
  const rekapItems: RekapItem[] = [
    {
      color: colors.success,
      label: "Hadir",
      value: recap?.hadir ?? 0,
    },
    {
      color: colors.danger,
      label: "Terlambat",
      value: recap?.terlambat ?? 0,
    },
    {
      color: colors.accent,
      label: "Izin",
      value: recap?.izin ?? 0,
    },
    {
      color: colors.icon,
      label: "Alfa",
      value: recap?.alfa ?? 0,
    },
  ];
  const totalStatus = rekapItems.reduce((total, item) => total + item.value, 0);
  const hadirRate =
    totalStatus > 0 ? Math.round(((recap?.hadir ?? 0) / totalStatus) * 100) : 0;
  const progressSegments = rekapItems.filter((item) => item.value > 0);
  const progressTotal = Math.max(totalStatus, 1);

  return (
    <View>
      <View className="mb-5 flex-row items-center justify-between">
        <Text className="text-[22px] font-bold text-[#111827]">
          Rekap Bulan Ini
        </Text>
        <Pressable
          accessibilityRole="button"
          onPress={() => router.push(REKAP_DETAIL_HREF)}
        >
          <Text className="text-[14px] font-semibold text-[#1A3C6E]">
            Lihat Detail
          </Text>
        </Pressable>
      </View>

      <View className="rounded-[18px] bg-white p-4" style={shadows.card}>
        {errorMessage ? (
          <Text className="mb-3 text-[13px] font-semibold text-[#E74C3C]">
            {errorMessage}
          </Text>
        ) : null}

        <View className="flex-row items-start justify-between">
          <View className="flex-1 pr-4">
            <View className="flex-row items-center">
              <View className="h-11 w-11 items-center justify-center rounded-[13px] bg-[#EAF7EF]">
                <CalendarCheck2
                  color={colors.success}
                  size={23}
                  strokeWidth={2.6}
                />
              </View>
              <View className="ml-3 flex-1">
                <Text className="text-[13px] font-bold uppercase text-[#8A94A6]">
                  Tingkat Kehadiran
                </Text>
                <Text className="mt-1 text-[14px] font-semibold text-[#5C667A]">
                  {isLoading
                    ? "Memuat data bulan ini"
                    : totalStatus > 0
                      ? `${recap?.hadir ?? 0} hadir dari ${totalStatus} catatan`
                      : "Belum ada data bulan ini"}
                </Text>
              </View>
            </View>
          </View>

          <View className="items-end">
            <Text className="text-[34px] font-bold text-[#1A1A2E]">
              {isLoading ? "..." : `${hadirRate}%`}
            </Text>
            <Text className="mt-0.5 text-[12px] font-bold uppercase text-[#8A94A6]">
              Hadir
            </Text>
          </View>
        </View>

        <View className="mt-5 h-4 flex-row overflow-hidden rounded-full bg-[#EEF0F5]">
          {isLoading ? (
            <View className="h-4 w-full bg-[#D7E3FF]" />
          ) : progressSegments.length > 0 ? (
            progressSegments.map((item) => (
              <View
                key={item.label}
                style={{
                  backgroundColor: item.color,
                  width: `${Math.max((item.value / progressTotal) * 100, 4)}%`,
                }}
              />
            ))
          ) : null}
        </View>

        <View className="mt-5 flex-row flex-wrap">
          <BreakdownItem
            color={colors.success}
            icon={<CalendarCheck2 color={colors.success} size={17} />}
            label="Hadir"
            value={recap?.hadir ?? 0}
            isLoading={isLoading}
          />
          <BreakdownItem
            color={colors.danger}
            icon={<Clock3 color={colors.danger} size={17} />}
            label="Terlambat"
            value={recap?.terlambat ?? 0}
            isLoading={isLoading}
          />
          <BreakdownItem
            color={colors.accent}
            icon={<FileText color={colors.accent} size={17} />}
            label="Izin"
            value={recap?.izin ?? 0}
            isLoading={isLoading}
          />
          <BreakdownItem
            color={colors.icon}
            icon={<CalendarX2 color={colors.icon} size={17} />}
            label="Alfa"
            value={recap?.alfa ?? 0}
            isLoading={isLoading}
          />
        </View>
      </View>
    </View>
  );
}

function BreakdownItem({
  color,
  icon,
  isLoading,
  label,
  value,
}: {
  color: string;
  icon: React.ReactNode;
  isLoading: boolean;
  label: string;
  value: number;
}) {
  return (
    <View className="mb-3 w-1/2 pr-3">
      <View className="flex-row items-center">
        <View
          className="mr-2 h-8 w-8 items-center justify-center rounded-full"
          style={{ backgroundColor: `${color}1A` }}
        >
          {icon}
        </View>
        <View className="flex-1">
          <Text className="text-[12px] font-bold text-[#5C667A]">{label}</Text>
          <Text className="mt-0.5 text-[16px] font-bold text-[#1A1A2E]">
            {isLoading ? "..." : value}
          </Text>
        </View>
      </View>
    </View>
  );
}
