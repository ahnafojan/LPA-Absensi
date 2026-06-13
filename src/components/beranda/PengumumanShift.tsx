import { StyleSheet, Text, View } from "react-native";
import { Megaphone } from "lucide-react-native";

export function PengumumanShift() {
  // TODO: ambil dari API.
  const announcement = {
    message: "Perubahan Shift Malam mulai pekan depan.",
    timeAgo: "2j yang lalu",
    title: "Pengumuman Shift",
  };

  return (
    <View className="flex-row items-center rounded-2xl bg-white p-5" style={styles.cardShadow}>
      <View className="h-12 w-12 items-center justify-center rounded-xl bg-[#EEF0F5]">
        <Megaphone color="#1A3C6E" size={22} strokeWidth={2.4} />
      </View>

      <View className="ml-4 flex-1">
        <View className="flex-row items-start justify-between">
          <Text className="flex-1 text-[16px] font-bold text-[#111827]">
            {announcement.title}
          </Text>
          <Text className="ml-3 text-[12px] text-[#9CA3AF]">
            {announcement.timeAgo}
          </Text>
        </View>
        <Text className="mt-1 text-[14px] leading-5 text-[#4B5563]" numberOfLines={1}>
          {announcement.message}
        </Text>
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
