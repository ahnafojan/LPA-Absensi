import { StyleSheet, Text, View } from "react-native";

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
      style={[styles.cardShadow, { borderLeftColor: color, borderLeftWidth: 4 }]}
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
        color="#E74C3C"
        label="Terlambat"
        unit="kali"
        value={terlambat}
      />
      <View className="w-4" />
      <StatCard color="#F5A623" label="Izin / Cuti" unit="hari" value={izin} />
    </View>
  );
}

const styles = StyleSheet.create({
  cardShadow: {
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 2,
  },
});
