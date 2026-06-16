import { useCallback, useEffect, useState } from "react";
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
  ActivityIndicator,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";

import {
  getEmployeeDisplayName,
  getEmployeeDivisionLabel,
  getEmployeeNikLabel,
  getEmployeePhotoUri,
} from "@/components/ui/employeeDataUtils";
import { PaginationControls } from "@/components/ui/PaginationControls";
import { RefreshableScrollView } from "@/components/ui/RefreshableScrollView";
import { UserAvatar } from "@/components/ui/UserAvatar";
import { getUserInitials } from "@/components/ui/userAvatarUtils";
import {
  getRealtimeAttendance,
  getTodaySummary,
  type AttendanceRecord,
  type AttendanceStatusApi,
  type TodaySummary,
} from "@/services/attendanceService";
import { useAuthStore } from "@/store/authStore";
import { shadows } from "@/styles/shadows";

type AttendanceStatus = "Hadir" | "Terlambat" | "Izin" | "Alfa" | "Belum Absen";
type AttendanceFilter = "Semua" | AttendanceStatus;

type AttendanceItem = {
  id: string;
  initials: string;
  photoUri?: string | null;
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

const PAGE_SIZE = 10;

const FILTERS: AttendanceFilter[] = [
  "Semua",
  "Hadir",
  "Terlambat",
  "Izin",
  "Alfa",
  "Belum Absen",
];

const EMPTY_SUMMARY: TodaySummary = {
  alfa: 0,
  belumAbsen: 0,
  hadir: 0,
  izin: 0,
  terlambat: 0,
};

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

  if (status === "Alfa") {
    return {
      backgroundColor: "rgba(231, 76, 60, 0.1)",
      color: "#B23B32",
    };
  }

  return {
    backgroundColor: "rgba(26, 60, 110, 0.08)",
    color: "#5C667A",
  };
}

function getStatusLabel(status?: AttendanceStatusApi): AttendanceStatus {
  if (status === "TERLAMBAT") {
    return "Terlambat";
  }

  if (status === "IZIN") {
    return "Izin";
  }

  if (status === "ALFA") {
    return "Alfa";
  }

  if (status === "BELUM_ABSEN") {
    return "Belum Absen";
  }

  return "Hadir";
}

function getStatusParam(filter: AttendanceFilter): AttendanceStatusApi | undefined {
  if (filter === "Hadir") {
    return "HADIR";
  }

  if (filter === "Terlambat") {
    return "TERLAMBAT";
  }

  if (filter === "Izin") {
    return "IZIN";
  }

  if (filter === "Alfa") {
    return "ALFA";
  }

  if (filter === "Belum Absen") {
    return "BELUM_ABSEN";
  }

  return undefined;
}

function getAvatarColor(status: AttendanceStatus) {
  if (status === "Hadir") {
    return "#1A3C6E";
  }

  if (status === "Terlambat" || status === "Alfa") {
    return "#B23B32";
  }

  if (status === "Izin") {
    return "#A66700";
  }

  return "#8AA8E0";
}

function formatTime(value?: string | null) {
  if (!value) {
    return undefined;
  }

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return undefined;
  }

  return date
    .toLocaleTimeString("id-ID", {
      hour: "2-digit",
      hour12: false,
      minute: "2-digit",
      timeZone: "Asia/Jakarta",
    })
    .replace(":", ".");
}

function toAttendanceItem(record: AttendanceRecord, index: number): AttendanceItem {
  const name = getEmployeeDisplayName(record.employee);
  const status = getStatusLabel(record.status);

  return {
    avatarColor: getAvatarColor(status),
    checkIn: formatTime(record.checkInAt),
    id: record.id || record.employee?.id || `attendance-${index}`,
    initials: getUserInitials(name),
    name,
    nik: getEmployeeNikLabel(record.employee),
    photoUri: getEmployeePhotoUri(record.employee),
    shift: record.shift?.name || "-",
    status,
    unit: getEmployeeDivisionLabel(record.employee),
  };
}

function AttendanceRow({ item }: { item: AttendanceItem }) {
  const statusStyle = getStatusStyle(item.status);

  return (
    <View className="rounded-[16px] bg-white p-4" style={shadows.card}>
      <View className="flex-row items-center">
        <UserAvatar
          backgroundColor={item.avatarColor}
          imageUri={item.photoUri}
          initials={item.initials}
        />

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
  const profileVersion = useAuthStore((state) => state.profileVersion);
  const [activeFilter, setActiveFilter] = useState<AttendanceFilter>("Semua");
  const [searchText, setSearchText] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [page, setPage] = useState(1);
  const [attendanceItems, setAttendanceItems] = useState<AttendanceItem[]>([]);
  const [attendanceTotal, setAttendanceTotal] = useState(0);
  const [summary, setSummary] = useState<TodaySummary>(EMPTY_SUMMARY);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState<string | undefined>();
  const [refreshKey, setRefreshKey] = useState(0);

  const handleRefresh = useCallback(() => {
    setRefreshKey((currentKey) => currentKey + 1);
  }, []);

  useEffect(() => {
    const timeoutId = setTimeout(() => {
      setPage(1);
      setSearchQuery(searchText.trim());
    }, 350);

    return () => {
      clearTimeout(timeoutId);
    };
  }, [searchText]);

  useEffect(() => {
    let isActive = true;

    async function fetchAttendance() {
      setIsLoading(true);
      setErrorMessage(undefined);

      try {
        const [summaryResponse, realtimeResponse] = await Promise.all([
          getTodaySummary(),
          getRealtimeAttendance({
            page,
            pageSize: PAGE_SIZE,
            search: searchQuery,
            status: getStatusParam(activeFilter),
          }),
        ]);

        if (!isActive) {
          return;
        }

        setSummary(summaryResponse);
        setAttendanceItems(realtimeResponse.items.map(toAttendanceItem));
        setAttendanceTotal(realtimeResponse.total);
      } catch (error) {
        if (!isActive) {
          return;
        }

        setSummary(EMPTY_SUMMARY);
        setAttendanceItems([]);
        setAttendanceTotal(0);
        setErrorMessage(
          error instanceof Error
            ? error.message
            : "Gagal mengambil data kehadiran",
        );
      } finally {
        if (isActive) {
          setIsLoading(false);
        }
      }
    }

    void fetchAttendance();

    return () => {
      isActive = false;
    };
  }, [activeFilter, page, profileVersion, refreshKey, searchQuery]);

  const monitoredTotal =
    summary.hadir +
    summary.terlambat +
    summary.izin +
    summary.alfa +
    summary.belumAbsen;

  return (
    <RefreshableScrollView
      className="flex-1 bg-[#F4F6FA]"
      contentContainerClassName="px-5 pb-8 pt-6"
      isRefreshing={isLoading}
      onRefresh={handleRefresh}
      showsVerticalScrollIndicator={false}
    >
      <Pressable
        accessibilityRole="button"
        className="mb-5 flex-row items-center self-start rounded-full bg-white px-4 py-3"
        onPress={() => {
          router.back();
        }}
        style={shadows.card}
      >
        <ArrowLeft color="#1A3C6E" size={20} strokeWidth={2.5} />
        <Text className="ml-2 text-[14px] font-bold text-[#1A3C6E]">
          Dashboard
        </Text>
      </Pressable>

      <View style={[styles.heroCard, shadows.card]}>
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
            value={monitoredTotal}
          />
          <SummaryMetric
            icon={CircleCheck}
            iconColor="#7EFBA4"
            label="Hadir"
            value={summary.hadir}
          />
          <SummaryMetric
            icon={Clock}
            iconColor="#FFB955"
            label="Terlambat"
            value={summary.terlambat}
          />
        </View>
      </View>

      <View style={styles.searchBox}>
        <Search color="#6B7280" size={20} strokeWidth={2.4} />
        <TextInput
          style={styles.searchInput}
          onChangeText={setSearchText}
          placeholder="Cari nama, NIK, atau divisi"
          placeholderTextColor="#8A94A6"
          value={searchText}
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
                setPage(1);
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
            {attendanceTotal} data
          </Text>
        </View>

        {isLoading ? (
          <View className="items-center rounded-[16px] bg-white p-6">
            <ActivityIndicator color="#1A3C6E" />
            <Text className="mt-3 text-[14px] font-bold text-[#5C667A]">
              Memuat data kehadiran...
            </Text>
          </View>
        ) : errorMessage ? (
          <View className="rounded-[16px] bg-white p-6">
            <Text className="text-center text-[14px] font-bold text-[#E74C3C]">
              {errorMessage}
            </Text>
            <Pressable
              accessibilityRole="button"
              className="mt-4 h-11 items-center justify-center rounded-[12px] bg-[#D7E3FF]"
              onPress={handleRefresh}
            >
              <Text className="text-[14px] font-bold text-[#1A3C6E]">
                Muat ulang
              </Text>
            </Pressable>
          </View>
        ) : attendanceItems.length > 0 ? (
          attendanceItems.map((item, index) => (
            <View className={index === 0 ? "" : "mt-4"} key={item.id}>
              <AttendanceRow item={item} />
            </View>
          ))
        ) : (
          <View className="rounded-[16px] bg-white p-6">
            <Text className="text-center text-[14px] font-bold text-[#5C667A]">
              Tidak ada data kehadiran sesuai pencarian.
            </Text>
          </View>
        )}

        <PaginationControls
          onPageChange={setPage}
          page={page}
          pageSize={PAGE_SIZE}
          totalItems={attendanceTotal}
        />
      </View>
    </RefreshableScrollView>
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
