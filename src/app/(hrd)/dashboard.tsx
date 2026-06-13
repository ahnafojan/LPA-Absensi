import { router, type Href } from "expo-router";
import {
  ArrowRight,
  CircleCheck,
  ClipboardList,
  Clock,
  UsersRound,
  type LucideIcon,
} from "lucide-react-native";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";

const TODAY = new Date().toLocaleDateString("id-ID", {
  day: "numeric",
  month: "long",
  weekday: "long",
  year: "numeric",
});

const KEHADIRAN_HREF = "/(hrd)/kehadiran" as Href;

type StatItem = {
  label: string;
  value: string;
  color: string;
  icon: LucideIcon;
};

const STATS: StatItem[] = [
  {
    label: "Total Karyawan",
    value: "1,248",
    color: "#1A3C6E",
    icon: UsersRound,
  },
  {
    label: "Hadir Hari Ini",
    value: "1,102",
    color: "#27AE60",
    icon: CircleCheck,
  },
  {
    label: "Terlambat",
    value: "42",
    color: "#E74C3C",
    icon: Clock,
  },
  {
    label: "Izin Pending",
    value: "15",
    color: "#F5A623",
    icon: ClipboardList,
  },
];

type AttendanceStatus = "Hadir" | "Terlambat" | "Izin" | "Belum Absen";

type AttendanceItem = {
  id: string;
  initials: string;
  name: string;
  unit: string;
  status: AttendanceStatus;
  avatarColor: string;
};

const ATTENDANCE_ITEMS: AttendanceItem[] = [
  {
    id: "emp-001",
    initials: "AS",
    name: "Andi Saputra",
    unit: "Produksi - Line 4",
    status: "Hadir",
    avatarColor: "#1A3C6E",
  },
  {
    id: "emp-002",
    initials: "BK",
    name: "Budi Kusuma",
    unit: "Logistik",
    status: "Terlambat",
    avatarColor: "#004721",
  },
  {
    id: "emp-003",
    initials: "CT",
    name: "Citra Triana",
    unit: "HR & Admin",
    status: "Izin",
    avatarColor: "#ABC7FF",
  },
  {
    id: "emp-004",
    initials: "DR",
    name: "Dedi Riswan",
    unit: "Quality Control",
    status: "Belum Absen",
    avatarColor: "#8AA8E0",
  },
  {
    id: "emp-005",
    initials: "EM",
    name: "Eka Mahendra",
    unit: "Produksi - Line 2",
    status: "Hadir",
    avatarColor: "#1A3C6E",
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

function StatCard({ color, icon: Icon, label, value }: StatItem) {
  return (
    <View
      className="mb-4 min-h-[150px] w-[48%] justify-between rounded-[16px] bg-white p-5"
      style={[styles.cardShadow, { borderLeftColor: color, borderLeftWidth: 4 }]}
    >
      <Icon color={color} size={26} strokeWidth={2.4} />
      <View>
        <Text className="text-[14px] font-medium text-[#5C667A]">{label}</Text>
        <Text className="mt-1 text-[28px] font-bold text-[#1A1A2E]">
          {value}
        </Text>
      </View>
    </View>
  );
}

function AttendanceRow({ item, showDivider }: {
  item: AttendanceItem;
  showDivider: boolean;
}) {
  const statusStyle = getStatusStyle(item.status);

  return (
    <View
      className="flex-row items-center px-4 py-4"
      style={showDivider ? styles.rowDivider : undefined}
    >
      <View
        className="h-[52px] w-[52px] items-center justify-center rounded-[16px]"
        style={{ backgroundColor: item.avatarColor }}
      >
        <Text className="text-[16px] font-bold text-white">{item.initials}</Text>
      </View>

      <View className="mx-4 flex-1">
        <Text className="text-[16px] font-semibold text-[#1A1A2E]">
          {item.name}
        </Text>
        <Text className="mt-1 text-[14px] font-medium text-[#5C667A]">
          {item.unit}
        </Text>
      </View>

      <View
        className="min-w-[78px] items-center rounded-full px-3 py-2"
        style={{ backgroundColor: statusStyle.backgroundColor }}
      >
        <Text
          className="text-center text-[12px] font-bold"
          style={{ color: statusStyle.color }}
        >
          {item.status}
        </Text>
      </View>
    </View>
  );
}

export default function HrdDashboardScreen() {
  return (
    <ScrollView
      className="flex-1 bg-[#F4F6FA]"
      contentContainerClassName="px-5 pb-32 pt-6"
      showsVerticalScrollIndicator={false}
    >
      <View>
        <Text className="text-[24px] font-bold text-[#1A3C6E]">
          Dashboard HRD
        </Text>
        <Text className="mt-1 text-[15px] font-medium capitalize text-[#5C667A]">
          {TODAY}
        </Text>
      </View>

      <View className="mt-6 flex-row flex-wrap justify-between">
        {STATS.map((item) => (
          <StatCard key={item.label} {...item} />
        ))}
      </View>

      <View className="mt-2 rounded-[16px] bg-white" style={styles.cardShadow}>
        <View className="flex-row items-center justify-between px-5 py-5">
          <Text className="text-[20px] font-bold text-[#1A1A2E]">
            Kehadiran Real-time
          </Text>
          <Pressable
            accessibilityRole="button"
            className="flex-row items-center"
            onPress={() => {
              router.push(KEHADIRAN_HREF);
            }}
          >
            <Text className="mr-1 text-[14px] font-semibold text-[#1A3C6E]">
              Lihat Semua
            </Text>
            <ArrowRight color="#1A3C6E" size={18} strokeWidth={2.5} />
          </Pressable>
        </View>

        {ATTENDANCE_ITEMS.map((item, index) => (
          <AttendanceRow
            item={item}
            key={item.id}
            showDivider={index > 0}
          />
        ))}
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
  rowDivider: {
    borderTopColor: "#E5E7EB",
    borderTopWidth: StyleSheet.hairlineWidth,
  },
});
