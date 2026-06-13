import { CalendarX, CircleCheck, Clock } from "lucide-react-native";
import { StyleSheet, Text, View } from "react-native";

export type ShiftJadwal = "Pagi" | "Siang" | "Malam" | "Libur";

type KartuJadwalProps = {
  hari: string;
  tanggal: string;
  mingguKe: number;
  shift: ShiftJadwal;
  jam?: string;
  status?: string;
};

type ShiftTheme = {
  borderColor: string;
  pillBackgroundColor: string;
  pillTextColor: string;
};

const SHIFT_THEME: Record<ShiftJadwal, ShiftTheme> = {
  Pagi: {
    borderColor: "#1A3C6E",
    pillBackgroundColor: "#1A3C6E",
    pillTextColor: "#FFFFFF",
  },
  Siang: {
    borderColor: "#F5A623",
    pillBackgroundColor: "#F5A623",
    pillTextColor: "#1A1A2E",
  },
  Malam: {
    borderColor: "#835500",
    pillBackgroundColor: "#835500",
    pillTextColor: "#FFFFFF",
  },
  Libur: {
    borderColor: "#E5E7EB",
    pillBackgroundColor: "#E5E7EB",
    pillTextColor: "#6B7280",
  },
};

export function KartuJadwal({
  hari,
  tanggal,
  mingguKe,
  shift,
  jam,
  status,
}: KartuJadwalProps) {
  const isLibur = shift === "Libur";
  const theme = SHIFT_THEME[shift];

  return (
    <View
      className="rounded-2xl bg-white p-4"
      style={[
        styles.cardShadow,
        {
          borderLeftColor: theme.borderColor,
          borderLeftWidth: 4,
        },
      ]}
    >
      <View className="flex-row items-start justify-between">
        <View
          className="flex-1 pr-3"
          style={isLibur ? styles.inactiveText : undefined}
        >
          <Text className="text-[16px] font-bold text-[#1A1A2E]">
            {hari}, {tanggal}
          </Text>
          <Text className="mt-1 text-[13px] font-semibold text-[#6B7280]">
            Minggu ke-{mingguKe}
          </Text>
        </View>

        <View
          className="rounded-full px-3 py-1"
          style={[
            { backgroundColor: theme.pillBackgroundColor },
            isLibur ? styles.inactiveText : undefined,
          ]}
        >
          <Text
            className="text-[13px] font-semibold"
            style={{ color: theme.pillTextColor }}
          >
            {isLibur ? "Libur" : `Shift ${shift}`}
          </Text>
        </View>
      </View>

      {isLibur ? (
        <View
          className="mt-6 flex-row items-center"
          style={styles.inactiveText}
        >
          <CalendarX color="#6B7280" size={22} strokeWidth={2.2} />
          <Text className="ml-4 text-[15px] font-semibold text-[#6B7280]">
            Tidak ada jadwal kerja
          </Text>
        </View>
      ) : (
        <View>
          {jam ? (
            <View className="mt-6 flex-row items-center">
              <Clock color="#6B7280" size={22} strokeWidth={2.2} />
              <Text className="ml-4 text-[15px] font-medium text-[#1A1A2E]">
                {jam}
              </Text>
            </View>
          ) : null}

          {status ? (
            <View className="mt-4 flex-row items-center">
              <CircleCheck color="#34C759" size={16} strokeWidth={2.4} />
              <Text className="ml-3 text-[13px] font-semibold text-[#34C759]">
                {status}
              </Text>
            </View>
          ) : null}
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  cardShadow: {
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 10,
    elevation: 2,
  },
  inactiveText: {
    opacity: 0.4,
  },
});
