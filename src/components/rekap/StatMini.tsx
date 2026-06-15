import { Text, View } from "react-native";

import { colors } from "@/styles/colors";
import { shadows } from "@/styles/shadows";

type StatMiniProps = {
  terlambat: number;
  izin: number;
};

type StatCardProps = {
  label: string;
  value: number;
  unit: string;
  color: string;
};

function StatCard({ label, value, unit, color }: StatCardProps) {
  return (
    <View
      className="flex-1 rounded-2xl bg-white p-5"
      style={[shadows.cardSoft, { borderLeftColor: color, borderLeftWidth: 4 }]}
    >
      <Text className="text-[13px] font-medium text-[#6B7280]">{label}</Text>
      <View className="mt-4 flex-row items-end">
        <Text className="text-[24px] font-bold" style={{ color }}>
          {value}
        </Text>
        <Text className="mb-1 ml-2 text-[13px] font-medium text-[#6B7280]">
          {unit}
        </Text>
      </View>
    </View>
  );
}

export function StatMini({ terlambat, izin }: StatMiniProps) {
  return (
    <View className="flex-row">
      <StatCard
        color={colors.danger}
        label="Terlambat"
        unit="kali"
        value={terlambat}
      />
      <View className="w-4" />
      <StatCard
        color={colors.accent}
        label="Izin / Cuti"
        unit="hari"
        value={izin}
      />
    </View>
  );
}
