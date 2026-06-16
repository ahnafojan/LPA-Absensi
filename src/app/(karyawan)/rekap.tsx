import { useCallback, useEffect, useState } from "react";
import { ActivityIndicator, Text, View } from "react-native";

import { HeaderJadwal } from "@/components/jadwal/HeaderJadwal";
import { RiwayatItem } from "@/components/rekap/RiwayatItem";
import { StatMini } from "@/components/rekap/StatMini";
import { TotalKehadiran } from "@/components/rekap/TotalKehadiran";
import { FilterButton } from "@/components/ui/FilterButton";
import { FilterSheet, type FilterSection } from "@/components/ui/FilterSheet";
import { PaginationControls } from "@/components/ui/PaginationControls";
import { RefreshableScrollView } from "@/components/ui/RefreshableScrollView";
import type { AttendanceStatusApi } from "@/services/attendanceService";
import {
  getRekapBulanan,
  getRiwayatDetail,
  type RekapBulanan,
  type RiwayatItem as RiwayatItemData,
} from "@/services/rekapService";

const PAGE_SIZE = 10;

type RekapTipeFilter = "semua" | AttendanceStatusApi;

const TIPE_FILTER_OPTIONS: Array<{
  label: string;
  value: RekapTipeFilter;
}> = [
  { label: "Semua Status", value: "semua" },
  { label: "Hadir", value: "HADIR" },
  { label: "Terlambat", value: "TERLAMBAT" },
  { label: "Izin", value: "IZIN" },
  { label: "Alfa", value: "ALFA" },
  { label: "Belum Absen", value: "BELUM_ABSEN" },
];

function getMonthValue(date: Date) {
  const month = String(date.getMonth() + 1).padStart(2, "0");

  return `${date.getFullYear()}-${month}`;
}

function getMonthLabel(month: string) {
  const [year, monthNumber] = month.split("-").map(Number);
  const date = new Date(year, (monthNumber || 1) - 1, 1);

  return date.toLocaleDateString("id-ID", {
    month: "long",
    year: "numeric",
  });
}

function shiftMonth(month: string, offset: number) {
  const [year, monthNumber] = month.split("-").map(Number);
  const date = new Date(year, (monthNumber || 1) - 1 + offset, 1);

  return getMonthValue(date);
}

export default function RekapScreen() {
  const [month, setMonth] = useState(getMonthValue(new Date()));
  const [rekapBulanan, setRekapBulanan] = useState<RekapBulanan | null>(null);
  const [riwayatDetail, setRiwayatDetail] = useState<RiwayatItemData[]>([]);
  const [riwayatTotal, setRiwayatTotal] = useState(0);
  const [tipeFilter, setTipeFilter] = useState<RekapTipeFilter>("semua");
  const [page, setPage] = useState(1);
  const [isFilterVisible, setIsFilterVisible] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState<string | undefined>();
  const [refreshKey, setRefreshKey] = useState(0);

  const handleRefresh = useCallback(() => {
    setRefreshKey((currentKey) => currentKey + 1);
  }, []);

  useEffect(() => {
    let isMounted = true;

    async function fetchRekap() {
      setIsLoading(true);
      setErrorMessage(undefined);

      const [rekapResponse, riwayatResponse] = await Promise.all([
        getRekapBulanan(month),
        getRiwayatDetail({
          page,
          pageSize: PAGE_SIZE,
          status: tipeFilter === "semua" ? undefined : tipeFilter,
        }),
      ]);

      if (isMounted) {
        setRekapBulanan(rekapResponse);
        setRiwayatDetail(riwayatResponse.items);
        setRiwayatTotal(riwayatResponse.total);
        setIsLoading(false);
      }
    }

    fetchRekap().catch((error) => {
      if (isMounted) {
        setRekapBulanan(null);
        setRiwayatDetail([]);
        setRiwayatTotal(0);
        setErrorMessage(
          error instanceof Error
            ? error.message
            : "Gagal mengambil rekap absensi",
        );
        setIsLoading(false);
      }
    });

    return () => {
      isMounted = false;
    };
  }, [month, page, refreshKey, tipeFilter]);

  const handlePrevMonth = () => {
    setMonth((currentMonth) => shiftMonth(currentMonth, -1));
    setPage(1);
  };

  const handleNextMonth = () => {
    setMonth((currentMonth) => shiftMonth(currentMonth, 1));
    setPage(1);
  };

  const activeFilterCount = tipeFilter !== "semua" ? 1 : 0;
  const filterSections: FilterSection[] = [
    {
      title: "Status Kehadiran",
      options: TIPE_FILTER_OPTIONS.map((option) => ({
        active: tipeFilter === option.value,
        label: option.label,
        onPress: () => {
          setTipeFilter(option.value);
          setPage(1);
        },
      })),
    },
  ];

  const handleResetFilter = () => {
    setTipeFilter("semua");
    setPage(1);
  };

  return (
    <>
      <RefreshableScrollView
        className="flex-1 bg-[#F4F6FA]"
        contentContainerClassName="px-5 pb-40 pt-6"
        isRefreshing={isLoading}
        onRefresh={handleRefresh}
        showsVerticalScrollIndicator={false}
      >
        <HeaderJadwal
          bulan={getMonthLabel(month)}
          onNext={handleNextMonth}
          onPrev={handlePrevMonth}
        />

        <View className="mt-4">
          <TotalKehadiran
            performa={rekapBulanan?.performa ?? "Memuat performa"}
            total={rekapBulanan?.totalHadir ?? 0}
          />
        </View>

        <View className="mt-4">
          <StatMini
            izin={rekapBulanan?.izin ?? 0}
            terlambat={rekapBulanan?.terlambat ?? 0}
          />
        </View>

        <View className="mt-8">
          <View className="flex-row items-center justify-between">
            <View>
              <Text className="text-[20px] font-bold text-[#1A1A2E]">
                Riwayat Detail
              </Text>
              <Text className="mt-1 text-[13px] font-bold text-[#5C667A]">
                {riwayatTotal} data
              </Text>
            </View>
            <FilterButton
              activeCount={activeFilterCount}
              onPress={() => {
                setIsFilterVisible(true);
              }}
            />
          </View>

          <View className="mt-4">
            {isLoading ? (
              <View className="items-center rounded-[16px] bg-white p-5">
                <ActivityIndicator color="#1A3C6E" />
                <Text className="mt-3 text-center text-[14px] font-bold text-[#5C667A]">
                  Memuat riwayat absensi...
                </Text>
              </View>
            ) : errorMessage ? (
              <View className="rounded-[16px] bg-white p-5">
                <Text className="text-center text-[14px] font-bold text-[#E74C3C]">
                  {errorMessage}
                </Text>
              </View>
            ) : riwayatDetail.length > 0 ? (
              riwayatDetail.map((item, index) => (
                <View className={index === 0 ? "" : "mt-4"} key={item.id}>
                  <RiwayatItem item={item} />
                </View>
              ))
            ) : (
              <View className="rounded-[16px] bg-white p-5">
                <Text className="text-center text-[14px] font-bold text-[#5C667A]">
                  Tidak ada riwayat sesuai filter.
                </Text>
              </View>
            )}

            <PaginationControls
              onPageChange={setPage}
              page={page}
              pageSize={PAGE_SIZE}
              totalItems={riwayatTotal}
            />
          </View>
        </View>
      </RefreshableScrollView>

      <FilterSheet
        description="Saring riwayat absensi berdasarkan status kehadiran."
        onApply={() => {
          setIsFilterVisible(false);
        }}
        onClose={() => {
          setIsFilterVisible(false);
        }}
        onReset={handleResetFilter}
        sections={filterSections}
        title="Filter Riwayat Detail"
        visible={isFilterVisible}
      />
    </>
  );
}
