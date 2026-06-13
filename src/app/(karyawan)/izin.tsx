import { useEffect, useMemo, useState } from "react";
import { Plus } from "lucide-react-native";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";

import { HeaderIzin } from "@/components/izin/HeaderIzin";
import { IzinItem } from "@/components/izin/IzinItem";
import { PengajuanIzinModal } from "@/components/izin/PengajuanIzinModal";
import { StatIzin } from "@/components/izin/StatIzin";
import { FilterButton } from "@/components/ui/FilterButton";
import { FilterSheet, type FilterSection } from "@/components/ui/FilterSheet";
import { PaginationControls } from "@/components/ui/PaginationControls";
import {
  getRiwayatIzin,
  getStatIzin,
  type IzinItem as IzinItemData,
  type StatusIzin,
  type StatIzin as StatIzinData,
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

export default function IzinScreen() {
  const [statIzin, setStatIzin] = useState<StatIzinData | null>(null);
  const [riwayatIzin, setRiwayatIzin] = useState<IzinItemData[]>([]);
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("semua");
  const [tipeFilter, setTipeFilter] = useState<TipeFilter>("semua");
  const [page, setPage] = useState(1);
  const [isFilterVisible, setIsFilterVisible] = useState(false);
  const [isPengajuanVisible, setIsPengajuanVisible] = useState(false);

  useEffect(() => {
    let isMounted = true;

    async function fetchIzin() {
      const [statResponse, riwayatResponse] = await Promise.all([
        getStatIzin(),
        getRiwayatIzin(),
      ]);

      if (isMounted) {
        setStatIzin(statResponse);
        setRiwayatIzin(riwayatResponse);
      }
    }

    fetchIzin();

    return () => {
      isMounted = false;
    };
  }, []);

  const filteredIzin = useMemo(() => {
    return riwayatIzin.filter((item) => {
      const matchesStatus =
        statusFilter === "semua" || item.status === statusFilter;
      const matchesTipe = tipeFilter === "semua" || item.tipe === tipeFilter;

      return matchesStatus && matchesTipe;
    });
  }, [riwayatIzin, statusFilter, tipeFilter]);

  const paginatedIzin = useMemo(() => {
    const startIndex = (page - 1) * PAGE_SIZE;
    return filteredIzin.slice(startIndex, startIndex + PAGE_SIZE);
  }, [filteredIzin, page]);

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

  const handleSubmitIzin = (item: IzinItemData) => {
    setRiwayatIzin((currentItems) => [item, ...currentItems]);
    setStatIzin((currentStat) =>
      currentStat
        ? {
            ...currentStat,
            totalIzin: currentStat.totalIzin + 1,
          }
        : currentStat,
    );
    setPage(1);
  };

  return (
    <View className="flex-1 bg-[#F4F6FA]">
      <ScrollView
        className="flex-1 bg-[#F4F6FA]"
        contentContainerClassName="px-5 pb-40 pt-6"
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
                {filteredIzin.length} data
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
            {paginatedIzin.length > 0 ? (
              paginatedIzin.map((item, index) => (
                <View className={index === 0 ? "" : "mt-4"} key={item.id}>
                  <IzinItem item={item} />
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
              totalItems={filteredIzin.length}
            />
          </View>
        </View>
      </ScrollView>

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
