import { Download, TrendingUp } from "lucide-react-native";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";

const REPORT_STATS = [
  {
    label: "Rata-rata Hadir",
    value: "91%",
    helper: "+3% dari Mei",
    color: "#27AE60",
  },
  {
    label: "Tingkat Terlambat",
    value: "4.2%",
    helper: "-1.1% dari Mei",
    color: "#F5A623",
  },
  {
    label: "Alfa",
    value: "18",
    helper: "Periode Juni",
    color: "#E74C3C",
  },
];

const UNIT_REPORTS = [
  { unit: "Produksi Line 1", percent: 94 },
  { unit: "Produksi Line 2", percent: 89 },
  { unit: "Quality Control", percent: 96 },
  { unit: "Logistik", percent: 87 },
  { unit: "HR & Admin", percent: 98 },
];

function ReportStatCard({
  color,
  helper,
  label,
  value,
}: (typeof REPORT_STATS)[number]) {
  return (
    <View className="rounded-[16px] bg-white p-5" style={styles.cardShadow}>
      <View className="flex-row items-center justify-between">
        <Text className="text-[14px] font-semibold text-[#5C667A]">
          {label}
        </Text>
        <TrendingUp color={color} size={20} strokeWidth={2.4} />
      </View>
      <Text className="mt-3 text-[30px] font-bold text-[#1A1A2E]">
        {value}
      </Text>
      <Text className="mt-1 text-[13px] font-semibold" style={{ color }}>
        {helper}
      </Text>
    </View>
  );
}

function UnitBar({ percent, unit }: { percent: number; unit: string }) {
  return (
    <View className="py-3">
      <View className="flex-row items-center justify-between">
        <Text className="text-[14px] font-semibold text-[#1A1A2E]">
          {unit}
        </Text>
        <Text className="text-[13px] font-bold text-[#1A3C6E]">
          {percent}%
        </Text>
      </View>
      <View className="mt-2 h-3 overflow-hidden rounded-full bg-[#E5E7EB]">
        <View
          className="h-3 rounded-full bg-[#1A3C6E]"
          style={{ width: `${percent}%` }}
        />
      </View>
    </View>
  );
}

export default function HrdLaporanScreen() {
  return (
    <ScrollView
      className="flex-1 bg-[#F4F6FA]"
      contentContainerClassName="px-5 pb-32 pt-6"
      showsVerticalScrollIndicator={false}
    >
      <View className="flex-row items-start justify-between">
        <View className="flex-1 pr-4">
          <Text className="text-[24px] font-bold text-[#1A3C6E]">
            Laporan HRD
          </Text>
          <Text className="mt-1 text-[15px] font-medium text-[#5C667A]">
            Periode Juni 2026
          </Text>
        </View>

        <Pressable
          accessibilityRole="button"
          className="h-12 w-12 items-center justify-center rounded-full bg-[#1A3C6E]"
        >
          <Download color="#FFFFFF" size={21} strokeWidth={2.5} />
        </Pressable>
      </View>

      <View className="mt-6">
        {REPORT_STATS.map((item, index) => (
          <View className={index === 0 ? "" : "mt-4"} key={item.label}>
            <ReportStatCard {...item} />
          </View>
        ))}
      </View>

      <View className="mt-8 rounded-[16px] bg-white p-5" style={styles.cardShadow}>
        <Text className="text-[20px] font-bold text-[#1A1A2E]">
          Kehadiran per Unit
        </Text>
        <View className="mt-3">
          {UNIT_REPORTS.map((item) => (
            <UnitBar key={item.unit} {...item} />
          ))}
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  cardShadow: {
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 12,
    elevation: 3,
  },
});
