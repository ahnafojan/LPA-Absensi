import { Pressable, Text, View } from "react-native";
import { router, type Href } from "expo-router";

import { colors } from "@/styles/colors";
import { shadows } from "@/styles/shadows";

interface RekapItem {
  label: string;
  value: number;
  color: string;
}

const REKAP_DETAIL_HREF = "/(karyawan)/rekap" as Href;

export function RekapBulan() {
  // TODO: ambil dari API.
  const rekapItems: RekapItem[] = [
    { label: "Hadir", value: 18, color: colors.success },
    { label: "Terlambat", value: 2, color: colors.danger },
    { label: "Izin", value: 1, color: colors.accent },
    { label: "Alfa", value: 0, color: colors.icon },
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
            style={[shadows.card, { borderBottomColor: item.color }]}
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
