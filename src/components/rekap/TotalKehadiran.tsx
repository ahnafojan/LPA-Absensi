import { CheckCircle } from "lucide-react-native";
import { StyleSheet, Text, View } from "react-native";

type TotalKehadiranProps = {
  total: number;
  performa: string;
};

export function TotalKehadiran({ total, performa }: TotalKehadiranProps) {
  return (
    <View className="relative overflow-hidden rounded-2xl bg-[#1A3C6E] p-5">
      <View className="absolute right-[-10px] top-8" style={styles.watermark}>
        <CheckCircle color="#FFFFFF" size={80} strokeWidth={2.2} />
      </View>

      <Text className="text-[15px] font-medium text-white/70">
        Total Kehadiran
      </Text>
      <Text className="mt-3 text-[32px] font-bold text-white">
        {total} Hari
      </Text>

      <View className="mt-6 flex-row items-center">
        <View className="h-3 w-3 rounded-full bg-[#27AE60]" />
        <Text className="ml-3 text-[18px] font-semibold italic text-[#27AE60]">
          {performa}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  watermark: {
    opacity: 0.1,
  },
});
