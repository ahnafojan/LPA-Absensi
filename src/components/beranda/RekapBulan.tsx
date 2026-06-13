import { Pressable, StyleSheet, Text, View } from "react-native";
import { router, type Href } from "expo-router";

interface RekapItem {
  label: string;
  value: number;
  color: string;
}

const REKAP_DETAIL_HREF = "/(karyawan)/rekap" as Href;

export function RekapBulan() {
  // TODO: ambil dari API.
  const rekapItems: RekapItem[] = [
    { label: "Hadir", value: 18, color: "#27AE60" },
    { label: "Terlambat", value: 2, color: "#E74C3C" },
    { label: "Izin", value: 1, color: "#F5A623" },
    { label: "Alfa", value: 0, color: "#6B7280" },
  ];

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

      <View className="flex-row flex-wrap justify-between">
        {rekapItems.map((item) => (
          <View
            className="mb-5 w-[48%] rounded-2xl border-b-2 bg-white p-5"
            key={item.label}
            style={[styles.cardShadow, { borderBottomColor: item.color }]}
          >
            <Text className="text-[14px] font-medium text-[#4B5563]">
              {item.label}
            </Text>
            <Text
              className="mt-3 text-[28px] font-bold"
              style={{ color: item.color }}
            >
              {item.value}
            </Text>
          </View>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  cardShadow: {
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 12,
    elevation: 4,
  },
});
