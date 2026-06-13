import { useMemo, useState } from "react";
import { router } from "expo-router";
import {
  ArrowLeft,
  CircleCheck,
  Clock,
  Search,
  SlidersHorizontal,
  UsersRound,
  type LucideIcon,
} from "lucide-react-native";
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";

type AttendanceStatus = "Hadir" | "Terlambat" | "Izin" | "Belum Absen";
type AttendanceFilter = "Semua" | AttendanceStatus;

type AttendanceItem = {
  id: string;
  initials: string;
  name: string;
  nik: string;
  unit: string;
  shift: string;
  checkIn?: string;
  status: AttendanceStatus;
  avatarColor: string;
};

type SummaryMetricProps = {
  icon: LucideIcon;
  iconColor: string;
  label: string;
  value: number;
};

const FILTERS: AttendanceFilter[] = [
  "Semua",
  "Hadir",
  "Terlambat",
  "Izin",
  "Belum Absen",
];

const ATTENDANCE_ITEMS: AttendanceItem[] = [
  {
    id: "emp-001",
    initials: "AS",
    name: "Andi Saputra",
    nik: "202301081",
    unit: "Produksi - Line 4",
    shift: "Pagi",
    checkIn: "06.54",
    status: "Hadir",
    avatarColor: "#1A3C6E",
  },
  {
    id: "emp-002",
    initials: "BK",
    name: "Budi Kusuma",
    nik: "202301082",
    unit: "Logistik",
    shift: "Pagi",
    checkIn: "07.18",
    status: "Terlambat",
    avatarColor: "#004721",
  },
  {
    id: "emp-003",
    initials: "CT",
    name: "Citra Triana",
    nik: "202301083",
    unit: "HR & Admin",
    shift: "Pagi",
    status: "Izin",
    avatarColor: "#8AA8E0",
  },
  {
    id: "emp-004",
    initials: "DR",
    name: "Dedi Riswan",
    nik: "202301084",
    unit: "Quality Control",
    shift: "Siang",
    status: "Belum Absen",
    avatarColor: "#ABC7FF",
  },
  {
    id: "emp-005",
    initials: "EM",
    name: "Eka Mahendra",
    nik: "202301085",
    unit: "Produksi - Line 2",
    shift: "Pagi",
    checkIn: "06.49",
    status: "Hadir",
    avatarColor: "#1A3C6E",
  },
  {
    id: "emp-006",
    initials: "RA",
    name: "Rina Aprilia",
    nik: "202301086",
    unit: "Produksi - Line 1",
    shift: "Malam",
    checkIn: "22.53",
    status: "Hadir",
    avatarColor: "#004721",
  },
  {
    id: "emp-007",
    initials: "FN",
    name: "Fajar Nugroho",
    nik: "202301087",
    unit: "Gudang Material",
    shift: "Siang",
    checkIn: "15.16",
    status: "Terlambat",
    avatarColor: "#1A3C6E",
  },
  {
    id: "emp-008",
    initials: "ML",
    name: "Mega Larasati",
    nik: "202301088",
    unit: "Quality Control",
    shift: "Pagi",
    status: "Belum Absen",
    avatarColor: "#8AA8E0",
  },
];

function getStatusStyle(status: AttendanceStatus) {
  if (status === "Hadir") {
    return {
      backgroundColor: "rgba(39, 174, 96, 0.1)",
      color: "#17824A",
    };
  }

  if (status === "Terlambat") {
    return {
      backgroundColor: "rgba(231, 76, 60, 0.1)",
      color: "#B23B32",
    };
  }

  if (status === "Izin") {
    return {
      backgroundColor: "rgba(245, 166, 35, 0.14)",
      color: "#A66700",
    };
  }

  return {
    backgroundColor: "rgba(26, 60, 110, 0.08)",
    color: "#5C667A",
  };
}

function AttendanceRow({ item }: { item: AttendanceItem }) {
  const statusStyle = getStatusStyle(item.status);

  return (
    <View className="rounded-[16px] bg-white p-4" style={styles.cardShadow}>
      <View className="flex-row items-center">
        <View
          className="h-[52px] w-[52px] items-center justify-center rounded-full"
          style={{ backgroundColor: item.avatarColor }}
        >
          <Text className="text-[16px] font-bold text-white">
            {item.initials}
          </Text>
        </View>

        <View className="mx-4 flex-1">
          <Text className="text-[16px] font-bold text-[#1A1A2E]">
            {item.name}
          </Text>
          <Text className="mt-1 text-[13px] font-semibold text-[#5C667A]">
            NIK {item.nik}
          </Text>
        </View>

        <View
          className="items-center rounded-full px-3 py-2"
          style={{ backgroundColor: statusStyle.backgroundColor }}
        >
          <Text
            className="text-[12px] font-bold"
            style={{ color: statusStyle.color }}
          >
            {item.status}
          </Text>
        </View>
      </View>

      <View className="mt-4 flex-row rounded-[12px] bg-[#F4F6FA] p-3">
        <View className="flex-1">
          <Text className="text-[11px] font-bold uppercase text-[#8A94A6]">
            Divisi
          </Text>
          <Text className="mt-1 text-[13px] font-bold text-[#1A1A2E]">
            {item.unit}
          </Text>
        </View>
        <View className="flex-1">
          <Text className="text-[11px] font-bold uppercase text-[#8A94A6]">
            Shift
          </Text>
          <Text className="mt-1 text-[13px] font-bold text-[#1A1A2E]">
            {item.shift}
          </Text>
        </View>
        <View className="flex-1">
          <Text className="text-[11px] font-bold uppercase text-[#8A94A6]">
            Check-in
          </Text>
          <Text className="mt-1 text-[13px] font-bold text-[#1A1A2E]">
            {item.checkIn ?? "-"}
          </Text>
        </View>
      </View>
    </View>
  );
}

function SummaryMetric({
  icon: Icon,
  iconColor,
  label,
  value,
}: SummaryMetricProps) {
  return (
    <View style={styles.summaryMetric}>
      <View style={styles.summaryIconWrap}>
        <Icon color={iconColor} size={25} strokeWidth={2.5} />
      </View>
      <Text style={styles.summaryValue}>{value}</Text>
      <Text style={styles.summaryLabel}>{label}</Text>
    </View>
  );
}

export default function HrdKehadiranScreen() {
  const [activeFilter, setActiveFilter] = useState<AttendanceFilter>("Semua");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredItems = useMemo(() => {
    const normalizedQuery = searchQuery.trim().toLowerCase();

    return ATTENDANCE_ITEMS.filter((item) => {
      const matchesFilter =
        activeFilter === "Semua" || item.status === activeFilter;
      const matchesSearch =
        normalizedQuery.length === 0 ||
        item.name.toLowerCase().includes(normalizedQuery) ||
        item.nik.includes(normalizedQuery) ||
        item.unit.toLowerCase().includes(normalizedQuery);

      return matchesFilter && matchesSearch;
    });
  }, [activeFilter, searchQuery]);

  const hadirCount = ATTENDANCE_ITEMS.filter(
    (item) => item.status === "Hadir",
  ).length;
  const lateCount = ATTENDANCE_ITEMS.filter(
    (item) => item.status === "Terlambat",
  ).length;

  return (
    <ScrollView
      className="flex-1 bg-[#F4F6FA]"
      contentContainerClassName="px-5 pb-8 pt-6"
      showsVerticalScrollIndicator={false}
    >
      <Pressable
        accessibilityRole="button"
        className="mb-5 flex-row items-center self-start rounded-full bg-white px-4 py-3"
        onPress={() => {
          router.back();
        }}
        style={styles.cardShadow}
      >
        <ArrowLeft color="#1A3C6E" size={20} strokeWidth={2.5} />
        <Text className="ml-2 text-[14px] font-bold text-[#1A3C6E]">
          Dashboard
        </Text>
      </Pressable>

      <View style={[styles.heroCard, styles.cardShadow]}>
        <Text style={styles.heroTitle}>
          Kehadiran Real-time
        </Text>
        <Text style={styles.heroDescription}>
          Pantau status absensi karyawan hari ini.
        </Text>

        <View style={styles.summaryRow}>
          <SummaryMetric
            icon={UsersRound}
            iconColor="#FFFFFF"
            label="Terpantau"
            value={ATTENDANCE_ITEMS.length}
          />
          <SummaryMetric
            icon={CircleCheck}
            iconColor="#7EFBA4"
            label="Hadir"
            value={hadirCount}
          />
          <SummaryMetric
            icon={Clock}
            iconColor="#FFB955"
            label="Terlambat"
            value={lateCount}
          />
        </View>
      </View>

      <View style={styles.searchBox}>
        <Search color="#6B7280" size={20} strokeWidth={2.4} />
        <TextInput
          style={styles.searchInput}
          onChangeText={setSearchQuery}
          placeholder="Cari nama, NIK, atau divisi"
          placeholderTextColor="#8A94A6"
          value={searchQuery}
        />
        <SlidersHorizontal color="#1A3C6E" size={20} strokeWidth={2.4} />
      </View>

      <ScrollView
        className="mt-4"
        contentContainerStyle={styles.filterContent}
        horizontal
        showsHorizontalScrollIndicator={false}
      >
        {FILTERS.map((filter) => {
          const isActive = activeFilter === filter;

          return (
            <Pressable
              accessibilityRole="button"
              key={filter}
              onPress={() => {
                setActiveFilter(filter);
              }}
              style={[styles.filterChip, isActive && styles.activeFilterChip]}
            >
              <Text
                style={[
                  styles.filterChipText,
                  isActive && styles.activeFilterChipText,
                ]}
              >
                {filter}
              </Text>
            </Pressable>
          );
        })}
      </ScrollView>

      <View className="mt-6">
        <View className="mb-4 flex-row items-center justify-between">
          <Text className="text-[20px] font-bold text-[#1A1A2E]">
            Daftar Kehadiran
          </Text>
          <Text className="text-[13px] font-bold text-[#5C667A]">
            {filteredItems.length} data
          </Text>
        </View>

        {filteredItems.map((item, index) => (
          <View className={index === 0 ? "" : "mt-4"} key={item.id}>
            <AttendanceRow item={item} />
          </View>
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  activeFilterChip: {
    backgroundColor: "#1A3C6E",
    borderColor: "#1A3C6E",
  },
  activeFilterChipText: {
    color: "#FFFFFF",
  },
  cardShadow: {
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 12,
    elevation: 3,
  },
  filterChip: {
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    borderColor: "#EEF0F5",
    borderRadius: 999,
    borderWidth: 1,
    justifyContent: "center",
    marginRight: 10,
    minHeight: 46,
    paddingHorizontal: 18,
  },
  filterChipText: {
    color: "#5C667A",
    fontSize: 13,
    fontWeight: "800",
  },
  filterContent: {
    paddingRight: 40,
  },
  heroCard: {
    backgroundColor: "#1A3C6E",
    borderRadius: 18,
    padding: 22,
  },
  heroDescription: {
    color: "#D7E3FF",
    fontSize: 14,
    fontWeight: "600",
    lineHeight: 20,
    marginTop: 6,
  },
  heroTitle: {
    color: "#FFFFFF",
    fontSize: 23,
    fontWeight: "800",
  },
  searchBox: {
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    borderColor: "#E5E7EB",
    borderRadius: 14,
    borderWidth: 1,
    flexDirection: "row",
    height: 58,
    marginTop: 24,
    paddingHorizontal: 16,
  },
  searchInput: {
    color: "#1A1A2E",
    flex: 1,
    fontSize: 15,
    fontWeight: "600",
    height: 54,
    paddingHorizontal: 12,
  },
  summaryIconWrap: {
    alignItems: "center",
    height: 30,
    justifyContent: "center",
  },
  summaryLabel: {
    color: "#EAF1FF",
    fontSize: 12,
    fontWeight: "800",
    marginTop: 3,
    textAlign: "center",
  },
  summaryMetric: {
    alignItems: "center",
    backgroundColor: "rgba(255, 255, 255, 0.12)",
    borderColor: "rgba(255, 255, 255, 0.14)",
    borderRadius: 16,
    borderWidth: 1,
    flex: 1,
    paddingHorizontal: 8,
    paddingVertical: 15,
  },
  summaryRow: {
    flexDirection: "row",
    gap: 10,
    marginTop: 20,
  },
  summaryValue: {
    color: "#FFFFFF",
    fontSize: 28,
    fontWeight: "800",
    marginTop: 10,
    textAlign: "center",
  },
});
