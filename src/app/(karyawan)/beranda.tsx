import { useCallback, useEffect, useState } from "react";
import { View } from "react-native";

import { GreetingCard } from "@/components/beranda/GreetingCard";
import { LokasiKantor } from "@/components/beranda/LokasiKantor";
import { PengumumanShift } from "@/components/beranda/PengumumanShift";
import { RekapBulan } from "@/components/beranda/RekapBulan";
import { StatusAbsensi } from "@/components/beranda/StatusAbsensi";
import { TombolAjukanIzin } from "@/components/beranda/TombolAjukanIzin";
import { RefreshableScrollView } from "@/components/ui/RefreshableScrollView";
import {
  getMyMonthlyRecap,
  getMyTodayAttendance,
  type AttendanceRecord,
  type MyMonthlyRecap,
} from "@/services/attendanceService";
import { useAuthStore } from "@/store/authStore";

function getCurrentMonth() {
  const date = new Date();
  const month = String(date.getMonth() + 1).padStart(2, "0");

  return `${date.getFullYear()}-${month}`;
}

export default function BerandaScreen() {
  const username = useAuthStore((state) => state.user?.username ?? "Karyawan");
  const [todayAttendance, setTodayAttendance] =
    useState<AttendanceRecord | null>(null);
  const [monthlyRecap, setMonthlyRecap] = useState<MyMonthlyRecap | null>(null);
  const [statusError, setStatusError] = useState<string | undefined>();
  const [recapError, setRecapError] = useState<string | undefined>();
  const [isLoading, setIsLoading] = useState(true);
  const [refreshKey, setRefreshKey] = useState(0);

  const handleRefresh = useCallback(() => {
    setRefreshKey((currentKey) => currentKey + 1);
  }, []);

  useEffect(() => {
    let isActive = true;

    async function fetchBeranda() {
      setIsLoading(true);
      setStatusError(undefined);
      setRecapError(undefined);

      const [todayResult, recapResult] = await Promise.allSettled([
        getMyTodayAttendance(),
        getMyMonthlyRecap(getCurrentMonth()),
      ]);

      if (!isActive) {
        return;
      }

      if (todayResult.status === "fulfilled") {
        setTodayAttendance(todayResult.value);
      } else {
        setTodayAttendance(null);
        setStatusError(
          todayResult.reason instanceof Error
            ? todayResult.reason.message
            : "Gagal mengambil status absensi",
        );
      }

      if (recapResult.status === "fulfilled") {
        setMonthlyRecap(recapResult.value);
      } else {
        setMonthlyRecap(null);
        setRecapError(
          recapResult.reason instanceof Error
            ? recapResult.reason.message
            : "Gagal mengambil rekap bulan ini",
        );
      }

      setIsLoading(false);
    }

    void fetchBeranda();

    return () => {
      isActive = false;
    };
  }, [refreshKey]);

  return (
    <RefreshableScrollView
      className="flex-1 bg-[#F4F6FA]"
      contentContainerClassName="px-6 pb-40 pt-6"
      isRefreshing={isLoading}
      onRefresh={handleRefresh}
      showsVerticalScrollIndicator={false}
    >
      <GreetingCard username={username} />

      <View className="mt-6">
        <StatusAbsensi
          attendance={todayAttendance}
          errorMessage={statusError}
          isLoading={isLoading}
        />
      </View>

      <View className="mt-8">
        <RekapBulan
          errorMessage={recapError}
          isLoading={isLoading}
          recap={monthlyRecap}
        />
      </View>

      <View className="mt-8">
        <TombolAjukanIzin />
      </View>

      <View className="mt-6">
        <PengumumanShift />
      </View>

      <View className="mt-8">
        <LokasiKantor />
      </View>
    </RefreshableScrollView>
  );
}
