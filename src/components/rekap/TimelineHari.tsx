import { ScrollView, Text, View } from "react-native";

type TimelineStatus = "hadir" | "terlambat" | "izin" | "libur" | string;

export type TimelineHariItem = {
  hari: string;
  tanggal: number;
  status: TimelineStatus;
  aktif: boolean;
};

type TimelineHariProps = {
  items: TimelineHariItem[];
};

const STATUS_COLORS: Record<string, string> = {
  hadir: "#27AE60",
  terlambat: "#E74C3C",
  izin: "#F5A623",
  libur: "#D1D5DB",
};

export function TimelineHari({ items }: TimelineHariProps) {
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerClassName="py-1"
    >
      {items.map((item, index) => {
        const dotColor = STATUS_COLORS[item.status] ?? "#D1D5DB";
        const isLast = index === items.length - 1;

        return (
          <View
            className={`${isLast ? "" : "mr-4"} h-[74px] w-[56px] items-center justify-center rounded-xl`}
            key={`${item.hari}-${item.tanggal}`}
            style={{ backgroundColor: item.aktif ? "#1A3C6E" : "#FFFFFF" }}
          >
            <Text
              className="text-[12px] font-bold uppercase"
              style={{ color: item.aktif ? "#FFFFFF" : "#6B7280" }}
            >
              {item.hari}
            </Text>
            <Text
              className="mt-2 text-[18px] font-bold"
              style={{ color: item.aktif ? "#FFFFFF" : "#1A1A2E" }}
            >
              {String(item.tanggal).padStart(2, "0")}
            </Text>
            <View
              className="mt-2 h-2 w-2 rounded-full"
              style={{ backgroundColor: dotColor }}
            />
          </View>
        );
      })}
    </ScrollView>
  );
}
