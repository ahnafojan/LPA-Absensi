import { Pressable, ScrollView, Text, View } from "react-native";

type PilihHariProps = {
  tanggalAktif: number;
  onSelect: (tanggal: number) => void;
};

type HariItem = {
  hari: string;
  tanggal: number;
};

// TODO: ambil dari API.
const HARI_LIST: HariItem[] = [
  { hari: "Min", tanggal: 22 },
  { hari: "Sen", tanggal: 23 },
  { hari: "Sel", tanggal: 24 },
  { hari: "Rab", tanggal: 25 },
  { hari: "Kam", tanggal: 26 },
  { hari: "Jum", tanggal: 27 },
  { hari: "Sab", tanggal: 28 },
];

export function PilihHari({ tanggalAktif, onSelect }: PilihHariProps) {
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerClassName="py-1"
    >
      {HARI_LIST.map((item, index) => {
        const isActive = item.tanggal === tanggalAktif;
        const isLast = index === HARI_LIST.length - 1;

        return (
          <Pressable
            key={`${item.hari}-${item.tanggal}`}
            className={`${isLast ? "" : "mr-3"} h-[72px] w-[56px] items-center justify-center rounded-xl border`}
            onPress={() => onSelect(item.tanggal)}
            style={{
              backgroundColor: isActive ? "#1A3C6E" : "#FFFFFF",
              borderColor: isActive ? "#1A3C6E" : "#E5E7EB",
            }}
          >
            <Text
              className="text-[12px] font-semibold"
              style={{ color: isActive ? "#FFFFFF" : "#6B7280" }}
            >
              {item.hari}
            </Text>
            <Text
              className="mt-2 text-[18px] font-bold"
              style={{ color: isActive ? "#FFFFFF" : "#1A1A2E" }}
            >
              {item.tanggal}
            </Text>
            <View
              className="mt-2 h-1.5 w-1.5 rounded-full"
              style={{ backgroundColor: isActive ? "#F5A623" : "transparent" }}
            />
          </Pressable>
        );
      })}
    </ScrollView>
  );
}
