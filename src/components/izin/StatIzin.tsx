import { StyleSheet, Text, View } from "react-native";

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
      style={[styles.cardShadow, { borderLeftColor: color, borderLeftWidth: 4 }]}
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
      <StatCard color="#F5A623" label="Total Izin" value={totalIzin} />
      <View className="w-4" />
      <StatCard color="#27AE60" label="Sisa Cuti" value={sisaCuti} />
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
