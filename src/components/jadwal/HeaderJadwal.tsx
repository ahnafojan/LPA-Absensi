import { ChevronLeft, ChevronRight } from "lucide-react-native";
import { Pressable, Text, View } from "react-native";

type HeaderJadwalProps = {
  bulan: string;
  onPrev: () => void;
  onNext: () => void;
};

const PRIMARY_COLOR = "#1A3C6E";

export function HeaderJadwal({ bulan, onPrev, onNext }: HeaderJadwalProps) {
  return (
    <View className="flex-row items-end justify-between">
      <View>
        <Text className="text-[12px] font-medium uppercase text-[#6B7280]">
          JADWAL KERJA
        </Text>
        <Text className="mt-1 text-[24px] font-bold text-[#1A1A2E]">
          {bulan}
        </Text>
      </View>

      <View className="flex-row items-center">
        <Pressable
          accessibilityLabel="Bulan sebelumnya"
          className="h-9 w-9 items-center justify-center rounded-lg border border-[#E5E7EB] bg-white"
          onPress={onPrev}
        >
          <ChevronLeft color={PRIMARY_COLOR} size={22} strokeWidth={2.4} />
        </Pressable>

        <Pressable
          accessibilityLabel="Bulan berikutnya"
          className="ml-3 h-9 w-9 items-center justify-center rounded-lg border border-[#E5E7EB] bg-white"
          onPress={onNext}
        >
          <ChevronRight color={PRIMARY_COLOR} size={22} strokeWidth={2.4} />
        </Pressable>
      </View>
    </View>
  );
}
