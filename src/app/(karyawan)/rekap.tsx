import { useEffect, useMemo, useState } from "react";
import { ScrollView, Text, View } from "react-native";

import { HeaderJadwal } from "@/components/jadwal/HeaderJadwal";
import { RiwayatItem } from "@/components/rekap/RiwayatItem";
import { StatMini } from "@/components/rekap/StatMini";
import {
  TimelineHari,
  type TimelineHariItem,
} from "@/components/rekap/TimelineHari";
import { TotalKehadiran } from "@/components/rekap/TotalKehadiran";
import { FilterButton } from "@/components/ui/FilterButton";
import { FilterSheet, type FilterSection } from "@/components/ui/FilterSheet";
import { PaginationControls } from "@/components/ui/PaginationControls";
import {
  getRekapBulanan,
  getRiwayatDetail,
  type RekapBulanan,
  type RiwayatItem as RiwayatItemData,
} from "@/services/rekapService";

const PAGE_SIZE = 10;

type RekapTipeFilter = "semua" | RiwayatItemData["tipe"];

const TIPE_FILTER_OPTIONS: Array<{
  label: string;
  value: RekapTipeFilter;
}> = [
  { label: "Semua Status", value: "semua" },
  { label: "Hadir", value: "hadir" },
  { label: "Terlambat", value: "terlambat" },
  { label: "Izin", value: "izin" },
  { label: "Alfa", value: "alfa" },
];

// TODO: ambil dari API.
const BULAN_LIST = ["September 2025", "Oktober 2025", "November 2025"];

// TODO: ambil dari API.
const TIMELINE_ITEMS: TimelineHariItem[] = [
  { hari: "Sen", tanggal: 1, status: "hadir", aktif: false },
  { hari: "Sel", tanggal: 2, status: "terlambat", aktif: false },
  { hari: "Rab", tanggal: 3, status: "hadir", aktif: true },
  { hari: "Kam", tanggal: 4, status: "hadir", aktif: false },
  { hari: "Jum", tanggal: 5, status: "izin", aktif: false },
  { hari: "Sab", tanggal: 6, status: "libur", aktif: false },
];

export default function RekapScreen() {
  const [bulanIndex, setBulanIndex] = useState(1);
  const [rekapBulanan, setRekapBulanan] = useState<RekapBulanan | null>(null);
  const [riwayatDetail, setRiwayatDetail] = useState<RiwayatItemData[]>([]);
  const [tipeFilter, setTipeFilter] = useState<RekapTipeFilter>("semua");
  const [page, setPage] = useState(1);
  const [isFilterVisible, setIsFilterVisible] = useState(false);

  useEffect(() => {
    let isMounted = true;

    async function fetchRekap() {
      const [rekapResponse, riwayatResponse] = await Promise.all([
        getRekapBulanan(),
        getRiwayatDetail(),
      ]);

      if (isMounted) {
        setRekapBulanan(rekapResponse);
        setRiwayatDetail(riwayatResponse);

        const activeMonthIndex = BULAN_LIST.findIndex(
          (bulan) => bulan === rekapResponse.bulan,
        );

        if (activeMonthIndex >= 0) {
          setBulanIndex(activeMonthIndex);
        }
      }
    }

    fetchRekap();

    return () => {
      isMounted = false;
    };
  }, []);

  const handlePrevMonth = () => {
    setBulanIndex((currentIndex) => Math.max(currentIndex - 1, 0));
  };

  const handleNextMonth = () => {
    setBulanIndex((currentIndex) =>
      Math.min(currentIndex + 1, BULAN_LIST.length - 1),
    );
  };

  const filteredRiwayat = useMemo(() => {
    return riwayatDetail.filter(
      (item) => tipeFilter === "semua" || item.tipe === tipeFilter,
    );
  }, [riwayatDetail, tipeFilter]);

  const paginatedRiwayat = useMemo(() => {
    const startIndex = (page - 1) * PAGE_SIZE;
    return filteredRiwayat.slice(startIndex, startIndex + PAGE_SIZE);
  }, [filteredRiwayat, page]);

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
      <ScrollView
        className="flex-1 bg-[#F4F6FA]"
        contentContainerClassName="px-5 pb-40 pt-6"
        showsVerticalScrollIndicator={false}
      >
        <HeaderJadwal
          bulan={BULAN_LIST[bulanIndex]}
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
          <Text className="text-[20px] font-bold text-[#1A1A2E]">
            Timeline Oktober
          </Text>
          <View className="mt-4">
            <TimelineHari items={TIMELINE_ITEMS} />
          </View>
        </View>

        <View className="mt-8">
          <View className="flex-row items-center justify-between">
            <View>
              <Text className="text-[20px] font-bold text-[#1A1A2E]">
                Riwayat Detail
              </Text>
              <Text className="mt-1 text-[13px] font-bold text-[#5C667A]">
                {filteredRiwayat.length} data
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
            {paginatedRiwayat.length > 0 ? (
              paginatedRiwayat.map((item, index) => (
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
              totalItems={filteredRiwayat.length}
            />
          </View>
        </View>
      </ScrollView>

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
