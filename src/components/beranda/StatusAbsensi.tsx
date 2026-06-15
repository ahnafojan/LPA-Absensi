import { Text, View } from "react-native";
import { CheckCircle2, ChevronRight } from "lucide-react-native";

import { colors } from "@/styles/colors";
import { shadows } from "@/styles/shadows";

export function StatusAbsensi() {
  // TODO: ambil dari API.
  const status = {
    checkIn: "07:45 WIB",
    label: "Hadir Tepat Waktu",
  };

  return (
    <View
      className="flex-row items-center rounded-2xl border-l-4 bg-white p-5"
      style={[shadows.card, { borderLeftColor: colors.success }]}
    >
      <View className="h-12 w-12 items-center justify-center rounded-full bg-[#EAF7EF]">
        <CheckCircle2 color={colors.success} size={28} strokeWidth={2.6} />
      </View>

      <View className="ml-4 flex-1">
        <Text className="text-[18px] font-bold text-[#111827]">
          {status.label}
        </Text>
        <Text className="mt-1 text-[15px] text-[#4B5563]">
          Check-in: {status.checkIn}
        </Text>
      </View>

      <ChevronRight color="#D1D5DB" size={24} strokeWidth={2.6} />
    </View>
  );
}
