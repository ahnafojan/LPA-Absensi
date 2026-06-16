import { useCallback, useEffect, useState } from "react";
import { router, type Href } from "expo-router";
import {
  ArrowRight,
  UsersRound,
} from "lucide-react-native";
import {
  getEmployeeDisplayName,
  getEmployeeDivisionLabel,
  getEmployeePhotoUri,
} from "@/components/ui/employeeDataUtils";
import {
  ActivityIndicator,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";

import { RefreshableScrollView } from "@/components/ui/RefreshableScrollView";
import { UserAvatar } from "@/components/ui/UserAvatar";
import { getUserInitials } from "@/components/ui/userAvatarUtils";
import {
  getRealtimeAttendance,
  getTodaySummary,
  type AttendanceRecord,
  type TodaySummary,
} from "@/services/attendanceService";
import { getEmployees } from "@/services/employeeService";
import { useAuthStore } from "@/store/authStore";
import { shadows } from "@/styles/shadows";

const TODAY = new Date().toLocaleDateString("id-ID", {
  day: "numeric",
  month: "long",
  weekday: "long",
  year: "numeric",
});

const KEHADIRAN_HREF = "/(hrd)/kehadiran" as Href;

type AttendanceStatus = "Hadir" | "Terlambat" | "Izin" | "Alfa" | "Belum Absen";

type AttendanceItem = {
  id: string;
  initials: string;
  photoUri?: string | null;
  name: string;
  unit: string;
  status: AttendanceStatus;
  avatarColor: string;
};

const EMPTY_SUMMARY: TodaySummary = {
  alfa: 0,
  belumAbsen: 0,
  hadir: 0,
  izin: 0,
  terlambat: 0,
};

const SUMMARY_SEGMENTS: Array<{
  color: string;
  key: keyof TodaySummary;
  label: string;
}> = [
  {
    color: "#27AE60",
    key: "hadir",
    label: "Hadir",
  },
  {
    color: "#E74C3C",
    key: "terlambat",
    label: "Terlambat",
  },
  {
    color: "#F5A623",
    key: "izin",
    label: "Izin",
  },
  {
    color: "#B23B32",
    key: "alfa",
    label: "Alfa",
  },
  {
    color: "#8A94A6",
    key: "belumAbsen",
    label: "Belum Absen",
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

function getStatusLabel(status?: AttendanceRecord["status"]): AttendanceStatus {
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

function getAvatarColor(status: AttendanceStatus) {
  if (status === "Hadir") {
    return "#1A3C6E";
  }

  if (status === "Terlambat") {
    return "#B23B32";
  }

  if (status === "Izin") {
    return "#A66700";
  }

  return "#8AA8E0";
}

function toAttendanceItem(record: AttendanceRecord, index: number): AttendanceItem {
  const name = getEmployeeDisplayName(record.employee);
  const status = getStatusLabel(record.status);

  return {
    avatarColor: getAvatarColor(status),
    id: record.id || record.employee?.id || `attendance-${index}`,
    initials: getUserInitials(name),
    name,
    photoUri: getEmployeePhotoUri(record.employee),
    status,
    unit: getEmployeeDivisionLabel(record.employee),
  };
}

function AttendanceProgressPanel({
  employeeTotal,
  isLoading,
  summary,
}: {
  employeeTotal: number;
  isLoading: boolean;
  summary: TodaySummary;
}) {
  const monitoredTotal = SUMMARY_SEGMENTS.reduce(
    (total, item) => total + summary[item.key],
    0,
  );
  const progressTotal = Math.max(monitoredTotal, 1);
  const attendanceRate =
    monitoredTotal > 0 ? Math.round((summary.hadir / monitoredTotal) * 100) : 0;

  return (
    <View
      className="mt-6 rounded-[18px] bg-white p-5"
      style={shadows.card}
    >
      <View className="flex-row items-start justify-between">
        <View className="flex-1 pr-4">
          <Text className="text-[13px] font-bold uppercase text-[#8A94A6]">
            Kehadiran Hari Ini
          </Text>
          <Text className="mt-2 text-[28px] font-bold text-[#1A1A2E]">
            {isLoading ? "..." : `${attendanceRate}%`}
          </Text>
          <Text className="mt-1 text-[14px] font-semibold text-[#5C667A]">
            {isLoading
              ? "Memuat ringkasan"
              : `${summary.hadir} hadir dari ${monitoredTotal} terpantau`}
          </Text>
        </View>

        <View className="items-end">
          <View className="h-12 w-12 items-center justify-center rounded-[14px] bg-[#EAF1FF]">
            <UsersRound color="#1A3C6E" size={24} strokeWidth={2.5} />
          </View>
          <Text className="mt-3 text-[12px] font-bold uppercase text-[#8A94A6]">
            Total Karyawan
          </Text>
          <Text className="text-[22px] font-bold text-[#1A3C6E]">
            {isLoading ? "..." : employeeTotal.toLocaleString("id-ID")}
          </Text>
        </View>
      </View>

      <View className="mt-5 h-4 flex-row overflow-hidden rounded-full bg-[#EEF0F5]">
        {SUMMARY_SEGMENTS.map((item) => {
          const value = summary[item.key];
          const widthPercent =
            monitoredTotal > 0 ? Math.max((value / progressTotal) * 100, 3) : 0;

          if (value === 0) {
            return null;
          }

          return (
            <View
              key={item.key}
              style={{
                backgroundColor: item.color,
                width: `${widthPercent}%`,
              }}
            />
          );
        })}
      </View>

      <View className="mt-5 flex-row flex-wrap">
        {SUMMARY_SEGMENTS.map((item) => (
          <View className="mb-3 w-1/2 pr-3" key={item.key}>
            <View className="flex-row items-center">
              <View
                className="mr-2 h-2.5 w-2.5 rounded-full"
                style={{ backgroundColor: item.color }}
              />
              <Text className="flex-1 text-[13px] font-semibold text-[#5C667A]">
                {item.label}
              </Text>
              <Text className="text-[14px] font-bold text-[#1A1A2E]">
                {isLoading ? "..." : summary[item.key]}
              </Text>
            </View>
          </View>
        ))}
      </View>
    </View>
  );
}

function AttendanceRow({
  item,
  showDivider,
}: {
  item: AttendanceItem;
  showDivider: boolean;
}) {
  const statusStyle = getStatusStyle(item.status);

  return (
    <View
      className="flex-row items-center px-4 py-4"
      style={showDivider ? styles.rowDivider : undefined}
    >
      <UserAvatar
        backgroundColor={item.avatarColor}
        imageUri={item.photoUri}
        initials={item.initials}
      />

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
  const profileVersion = useAuthStore((state) => state.profileVersion);
  const [employeeTotal, setEmployeeTotal] = useState(0);
  const [todaySummary, setTodaySummary] =
    useState<TodaySummary>(EMPTY_SUMMARY);
  const [attendanceItems, setAttendanceItems] = useState<AttendanceItem[]>([]);
  const [dashboardError, setDashboardError] = useState<string | undefined>();
  const [isLoadingDashboard, setIsLoadingDashboard] = useState(true);
  const [refreshKey, setRefreshKey] = useState(0);

  const handleRefresh = useCallback(() => {
    setRefreshKey((currentKey) => currentKey + 1);
  }, []);

  useEffect(() => {
    let isActive = true;

    async function fetchDashboard() {
      setIsLoadingDashboard(true);
      setDashboardError(undefined);

      try {
        const [employeeResponse, summaryResponse, realtimeResponse] =
          await Promise.all([
            getEmployees({
              page: 1,
              pageSize: 1,
            }),
            getTodaySummary(),
            getRealtimeAttendance({
              page: 1,
              pageSize: 5,
            }),
          ]);

        if (isActive) {
          setEmployeeTotal(employeeResponse.total);
          setTodaySummary(summaryResponse);
          setAttendanceItems(realtimeResponse.items.map(toAttendanceItem));
        }
      } catch (error) {
        if (isActive) {
          setEmployeeTotal(0);
          setTodaySummary(EMPTY_SUMMARY);
          setAttendanceItems([]);
          setDashboardError(
            error instanceof Error
              ? error.message
              : "Gagal mengambil data dashboard",
          );
        }
      } finally {
        if (isActive) {
          setIsLoadingDashboard(false);
        }
      }
    }

    void fetchDashboard();

    return () => {
      isActive = false;
    };
  }, [profileVersion, refreshKey]);

  return (
    <RefreshableScrollView
      className="flex-1 bg-[#F4F6FA]"
      contentContainerClassName="px-5 pb-32 pt-6"
      isRefreshing={isLoadingDashboard}
      onRefresh={handleRefresh}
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

      <AttendanceProgressPanel
        employeeTotal={employeeTotal}
        isLoading={isLoadingDashboard}
        summary={todaySummary}
      />

      <View className="mt-6 rounded-[16px] bg-white" style={shadows.card}>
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

        {isLoadingDashboard ? (
          <View className="items-center border-t border-[#E5E7EB] px-5 py-8">
            <ActivityIndicator color="#1A3C6E" />
            <Text className="mt-3 text-[14px] font-bold text-[#5C667A]">
              Memuat kehadiran...
            </Text>
          </View>
        ) : dashboardError ? (
          <View className="border-t border-[#E5E7EB] px-5 py-8">
            <Text className="text-center text-[14px] font-bold text-[#E74C3C]">
              {dashboardError}
            </Text>
          </View>
        ) : attendanceItems.length > 0 ? (
          attendanceItems.map((item, index) => (
            <AttendanceRow item={item} key={item.id} showDivider={index > 0} />
          ))
        ) : (
          <View className="border-t border-[#E5E7EB] px-5 py-8">
            <Text className="text-center text-[14px] font-bold text-[#5C667A]">
              Belum ada data kehadiran hari ini.
            </Text>
          </View>
        )}
      </View>
    </RefreshableScrollView>
  );
}

const styles = StyleSheet.create({
  rowDivider: {
    borderTopColor: "#E5E7EB",
    borderTopWidth: StyleSheet.hairlineWidth,
  },
});
