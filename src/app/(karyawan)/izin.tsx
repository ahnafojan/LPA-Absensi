import { useCallback, useEffect, useRef, useState } from "react";
import { useFocusEffect } from "expo-router";
import { Plus } from "lucide-react-native";
import {
  ActivityIndicator,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";

import { HeaderIzin } from "@/components/izin/HeaderIzin";
import { IzinItem } from "@/components/izin/IzinItem";
import { PengajuanIzinModal } from "@/components/izin/PengajuanIzinModal";
import { StatIzin } from "@/components/izin/StatIzin";
import { FilterButton } from "@/components/ui/FilterButton";
import { FilterSheet, type FilterSection } from "@/components/ui/FilterSheet";
import { PaginationControls } from "@/components/ui/PaginationControls";
import { RefreshableScrollView } from "@/components/ui/RefreshableScrollView";
import { ApiRequestError } from "@/services/apiClient";
import {
  getRiwayatIzin,
  getStatIzin,
  type IzinItem as IzinItemData,
  type StatusIzin,
  type StatIzin as StatIzinData,
  submitIzin,
  type SubmitIzinPayload,
  type TipeIzin,
} from "@/services/izinService";

const PAGE_SIZE = 10;

type StatusFilter = "semua" | StatusIzin;
type TipeFilter = "semua" | TipeIzin;

const STATUS_OPTIONS: Array<{ label: string; value: StatusFilter }> = [
  { label: "Semua Status", value: "semua" },
  { label: "Menunggu", value: "menunggu" },
  { label: "Disetujui", value: "disetujui" },
  { label: "Ditolak", value: "ditolak" },
];

const TIPE_OPTIONS: Array<{ label: string; value: TipeFilter }> = [
  { label: "Semua Tipe", value: "semua" },
  { label: "Sakit", value: "sakit" },
  { label: "Cuti", value: "cuti" },
  { label: "Pribadi", value: "keperluan_pribadi" },
  { label: "Duka", value: "duka" },
  { label: "Lainnya", value: "lainnya" },
];

function isGenericEmptyHistoryError(error: unknown) {
  if (!(error instanceof ApiRequestError)) {
    return false;
  }

  const message = error.message.toLowerCase();

  return (
    error.status === 404 ||
    (error.status !== undefined &&
      error.status >= 500 &&
      message.includes("terjadi kesalahan pada server"))
  );
}

export default function IzinScreen() {
  const [statIzin, setStatIzin] = useState<StatIzinData | null>(null);
  const [riwayatIzin, setRiwayatIzin] = useState<IzinItemData[]>([]);
  const [riwayatTotal, setRiwayatTotal] = useState(0);
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("semua");
  const [tipeFilter, setTipeFilter] = useState<TipeFilter>("semua");
  const [page, setPage] = useState(1);
  const [isFilterVisible, setIsFilterVisible] = useState(false);
  const [isPengajuanVisible, setIsPengajuanVisible] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState<string | undefined>();
  const [refreshKey, setRefreshKey] = useState(0);
  const hasFocusedOnce = useRef(false);

  const handleRefresh = useCallback(() => {
    setRefreshKey((currentKey) => currentKey + 1);
  }, []);

  useFocusEffect(
    useCallback(() => {
      if (!hasFocusedOnce.current) {
        hasFocusedOnce.current = true;
        return;
      }

      handleRefresh();
    }, [handleRefresh]),
  );

  useEffect(() => {
    let isMounted = true;

    async function fetchIzin() {
      setIsLoading(true);
      setErrorMessage(undefined);

      const [statResult, riwayatResult] = await Promise.allSettled([
        getStatIzin(),
        getRiwayatIzin({
          page,
          pageSize: PAGE_SIZE,
          status: statusFilter === "semua" ? undefined : statusFilter,
          tipe: tipeFilter === "semua" ? undefined : tipeFilter,
        }),
      ]);

      if (!isMounted) {
        return;
      }

      if (statResult.status === "fulfilled") {
        setStatIzin(statResult.value);
      } else {
        setStatIzin(null);
      }

      if (riwayatResult.status === "fulfilled") {
        setRiwayatIzin(riwayatResult.value.items);
        setRiwayatTotal(riwayatResult.value.total);
      } else if (isGenericEmptyHistoryError(riwayatResult.reason)) {
        setRiwayatIzin([]);
        setRiwayatTotal(0);
      } else {
        setRiwayatIzin([]);
        setRiwayatTotal(0);
        setErrorMessage(
          riwayatResult.reason instanceof Error
            ? riwayatResult.reason.message
            : "Gagal mengambil data izin",
        );
      }

      if (isMounted) {
        setIsLoading(false);
      }
    }

    void fetchIzin();

    return () => {
      isMounted = false;
    };
  }, [page, refreshKey, statusFilter, tipeFilter]);

  const activeFilterCount =
    (statusFilter !== "semua" ? 1 : 0) + (tipeFilter !== "semua" ? 1 : 0);

  const filterSections: FilterSection[] = [
    {
      title: "Status",
      options: STATUS_OPTIONS.map((option) => ({
        active: statusFilter === option.value,
        label: option.label,
        onPress: () => {
          setStatusFilter(option.value);
          setPage(1);
        },
      })),
    },
    {
      title: "Jenis Izin",
      options: TIPE_OPTIONS.map((option) => ({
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
    setStatusFilter("semua");
    setTipeFilter("semua");
    setPage(1);
  };

  const handleSubmitIzin = async (payload: SubmitIzinPayload) => {
    await submitIzin(payload);
    setPage(1);
    handleRefresh();
  };

  return (
    <View className="flex-1 bg-[#F4F6FA]">
      <RefreshableScrollView
        className="flex-1 bg-[#F4F6FA]"
        contentContainerClassName="px-5 pb-40 pt-6"
        isRefreshing={isLoading}
        onRefresh={handleRefresh}
        showsVerticalScrollIndicator={false}
      >
        <HeaderIzin
          onAjukanIzin={() => {
            setIsPengajuanVisible(true);
          }}
        />

        <View className="mt-4">
          <StatIzin
            sisaCuti={statIzin?.sisaCuti ?? 0}
            totalIzin={statIzin?.totalIzin ?? 0}
          />
        </View>

        <View className="mt-8">
          <View className="flex-row items-center justify-between">
            <View>
              <Text className="text-[20px] font-bold text-[#1A1A2E]">
                Riwayat Pengajuan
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
                  Memuat riwayat izin...
                </Text>
              </View>
            ) : errorMessage ? (
              <View className="rounded-[16px] bg-white p-5">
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
            ) : riwayatIzin.length > 0 ? (
              riwayatIzin.map((item, index) => (
                <View className={index === 0 ? "" : "mt-4"} key={item.id}>
                  <IzinItem item={item} />
                </View>
              ))
            ) : (
              <View className="rounded-[16px] bg-white p-5">
                <Text className="text-center text-[14px] font-bold text-[#5C667A]">
                  {activeFilterCount > 0
                    ? "Tidak ada riwayat sesuai filter."
                    : "Belum ada riwayat pengajuan izin."}
                </Text>
                <Text className="mt-2 text-center text-[13px] font-medium leading-5 text-[#8A94A6]">
                  {activeFilterCount > 0
                    ? "Coba ubah filter status atau jenis izin."
                    : "Pengajuan yang Anda kirim akan muncul di sini."}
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

      <Pressable
        accessibilityRole="button"
        className="h-14 w-14 items-center justify-center rounded-full bg-[#1A3C6E]"
        onPress={() => {
          setIsPengajuanVisible(true);
        }}
        style={styles.fab}
      >
        <Plus color="#FFFFFF" size={30} strokeWidth={2.8} />
      </Pressable>

      <FilterSheet
        description="Saring riwayat izin berdasarkan status dan jenis pengajuan."
        onApply={() => {
          setIsFilterVisible(false);
        }}
        onClose={() => {
          setIsFilterVisible(false);
        }}
        onReset={handleResetFilter}
        sections={filterSections}
        title="Filter Riwayat Izin"
        visible={isFilterVisible}
      />

      <PengajuanIzinModal
        onClose={() => {
          setIsPengajuanVisible(false);
        }}
        onSubmit={handleSubmitIzin}
        visible={isPengajuanVisible}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  fab: {
    position: "absolute",
    bottom: 116,
    right: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.18,
    shadowRadius: 12,
    elevation: 6,
  },
});
