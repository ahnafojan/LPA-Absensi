import { useEffect, useState } from "react";
import { ScrollView, Text, View } from "react-native";

import { HeaderJadwal } from "@/components/jadwal/HeaderJadwal";
import { RiwayatItem } from "@/components/rekap/RiwayatItem";
import { StatMini } from "@/components/rekap/StatMini";
import {
  TimelineHari,
  type TimelineHariItem,
} from "@/components/rekap/TimelineHari";
import { TotalKehadiran } from "@/components/rekap/TotalKehadiran";
import {
  getRekapBulanan,
  getRiwayatDetail,
  type RekapBulanan,
  type RiwayatItem as RiwayatItemData,
} from "@/services/rekapService";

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

  return (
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
          <Text className="text-[20px] font-bold text-[#1A1A2E]">
            Riwayat Detail
          </Text>
          <Text className="text-[14px] font-semibold text-[#1A3C6E]">
            Filter
          </Text>
        </View>

        <View className="mt-4">
          {riwayatDetail.map((item, index) => (
            <View className={index === 0 ? "" : "mt-4"} key={item.id}>
              <RiwayatItem item={item} />
            </View>
          ))}
        </View>
      </View>
    </ScrollView>
  );
}
