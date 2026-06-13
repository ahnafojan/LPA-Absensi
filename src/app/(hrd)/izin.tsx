import { CircleCheck, Clock, ClipboardList } from "lucide-react-native";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";

type IzinStatus = "Menunggu" | "Disetujui";

type IzinRequest = {
  id: string;
  name: string;
  unit: string;
  type: string;
  date: string;
  status: IzinStatus;
};

const SUMMARY_ITEMS = [
  {
    label: "Menunggu",
    value: 15,
    color: "#F5A623",
    icon: Clock,
  },
  {
    label: "Disetujui Bulan Ini",
    value: 42,
    color: "#27AE60",
    icon: CircleCheck,
  },
];

const REQUESTS: IzinRequest[] = [
  {
    id: "izin-001",
    name: "Rina Aprilia",
    unit: "Produksi - Line 1",
    type: "Sakit",
    date: "13 Juni 2026",
    status: "Menunggu",
  },
  {
    id: "izin-002",
    name: "Fajar Nugroho",
    unit: "Gudang Material",
    type: "Cuti Tahunan",
    date: "14 Juni 2026",
    status: "Menunggu",
  },
  {
    id: "izin-003",
    name: "Mega Larasati",
    unit: "Quality Control",
    type: "Keperluan Keluarga",
    date: "12 Juni 2026",
    status: "Disetujui",
  },
];

function SummaryCard({
  color,
  icon: Icon,
  label,
  value,
}: (typeof SUMMARY_ITEMS)[number]) {
  return (
    <View
      className="w-[48%] rounded-[16px] bg-white p-5"
      style={styles.cardShadow}
    >
      <Icon color={color} size={24} strokeWidth={2.4} />
      <Text className="mt-4 text-[14px] font-semibold text-[#5C667A]">
        {label}
      </Text>
      <Text className="mt-1 text-[28px] font-bold text-[#1A1A2E]">
        {value}
      </Text>
    </View>
  );
}

function RequestCard({ item }: { item: IzinRequest }) {
  const isPending = item.status === "Menunggu";

  return (
    <View className="rounded-[16px] bg-white p-5" style={styles.cardShadow}>
      <View className="flex-row items-start justify-between">
        <View className="flex-1 pr-4">
          <Text className="text-[17px] font-bold text-[#1A1A2E]">
            {item.name}
          </Text>
          <Text className="mt-1 text-[14px] font-medium text-[#5C667A]">
            {item.unit}
          </Text>
        </View>

        <View
          className="rounded-full px-3 py-2"
          style={{
            backgroundColor: isPending
              ? "rgba(245, 166, 35, 0.14)"
              : "rgba(39, 174, 96, 0.1)",
          }}
        >
          <Text
            className="text-[12px] font-bold"
            style={{ color: isPending ? "#A66700" : "#17824A" }}
          >
            {item.status}
          </Text>
        </View>
      </View>

      <View className="mt-5 flex-row items-center">
        <View className="mr-3 h-10 w-10 items-center justify-center rounded-full bg-[#D7E3FF]">
          <ClipboardList color="#1A3C6E" size={20} strokeWidth={2.4} />
        </View>
        <View>
          <Text className="text-[14px] font-bold text-[#1A1A2E]">
            {item.type}
          </Text>
          <Text className="mt-0.5 text-[13px] font-medium text-[#5C667A]">
            {item.date}
          </Text>
        </View>
      </View>

      {isPending ? (
        <View className="mt-5 flex-row">
          <Pressable
            accessibilityRole="button"
            className="mr-3 h-12 flex-1 items-center justify-center rounded-[12px] bg-[#1A3C6E]"
          >
            <Text className="text-[14px] font-bold text-white">Setujui</Text>
          </Pressable>
          <Pressable
            accessibilityRole="button"
            className="h-12 flex-1 items-center justify-center rounded-[12px] border border-[#E74C3C] bg-white"
          >
            <Text className="text-[14px] font-bold text-[#E74C3C]">Tolak</Text>
          </Pressable>
        </View>
      ) : null}
    </View>
  );
}

export default function HrdIzinScreen() {
  return (
    <ScrollView
      className="flex-1 bg-[#F4F6FA]"
      contentContainerClassName="px-5 pb-32 pt-6"
      showsVerticalScrollIndicator={false}
    >
      <Text className="text-[24px] font-bold text-[#1A3C6E]">
        Approval Izin
      </Text>
      <Text className="mt-1 text-[15px] font-medium text-[#5C667A]">
        Pantau dan validasi pengajuan karyawan.
      </Text>

      <View className="mt-6 flex-row justify-between">
        {SUMMARY_ITEMS.map((item) => (
          <SummaryCard key={item.label} {...item} />
        ))}
      </View>

      <View className="mt-8">
        <Text className="text-[20px] font-bold text-[#1A1A2E]">
          Pengajuan Terbaru
        </Text>
        <View className="mt-4">
          {REQUESTS.map((item, index) => (
            <View className={index === 0 ? "" : "mt-4"} key={item.id}>
              <RequestCard item={item} />
            </View>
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
