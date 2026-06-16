import { Text, View } from "react-native";

import { colors } from "@/styles/colors";
import { shadows } from "@/styles/shadows";

type StatIzinProps = {
  totalIzin: number;
  sisaCuti: number;
};

type StatCardProps = {
  label: string;
  value: number;
  color: string;
};

function StatCard({ label, value, color }: StatCardProps) {
  return (
    <View
      className="flex-1 rounded-2xl bg-white p-5"
      style={[shadows.cardSoft, { borderLeftColor: color, borderLeftWidth: 4 }]}
    >
      <Text className="text-[13px] font-medium text-[#6B7280]">{label}</Text>
      <Text className="mt-3 text-[28px] font-bold" style={{ color }}>
        {String(value).padStart(2, "0")}
      </Text>
    </View>
  );
}

export function StatIzin({ totalIzin, sisaCuti }: StatIzinProps) {
  return (
    <View className="flex-row">
      <StatCard color={colors.accent} label="Total Izin" value={totalIzin} />
      <View className="w-4" />
      <StatCard
        color={colors.success}
        label="Sisa Cuti Hari"
        value={sisaCuti}
      />
    </View>
  );
}
