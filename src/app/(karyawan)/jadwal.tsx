import { useState } from "react";
import { ScrollView, View } from "react-native";

import { LokasiKantor } from "@/components/beranda/LokasiKantor";
import { HeaderJadwal } from "@/components/jadwal/HeaderJadwal";
import { KartuJadwal, type ShiftJadwal } from "@/components/jadwal/KartuJadwal";
import { PilihHari } from "@/components/jadwal/PilihHari";

const FACTORY_IMAGE_URL = "https://picsum.photos/500/200?grayscale";
const FACTORY_OVERLAY_TEXT =
  "Safety starts with discipline and timely attendance.";

// TODO: ambil dari API.
const BULAN_LIST = ["September 2023", "Oktober 2023", "November 2023"];

type JadwalItem = {
  hari: string;
  tanggal: string;
  mingguKe: number;
  shift: ShiftJadwal;
  jam?: string;
  status?: string;
};

// TODO: ambil dari API.
const JADWAL_LIST: JadwalItem[] = [
  {
    hari: "Senin",
    tanggal: "23 Okt",
    mingguKe: 4,
    shift: "Pagi",
    jam: "07:00 - 15:00 WIB",
    status: "Terjadwal",
  },
  {
    hari: "Selasa",
    tanggal: "24 Okt",
    mingguKe: 4,
    shift: "Siang",
    jam: "15:00 - 23:00 WIB",
  },
  {
    hari: "Rabu",
    tanggal: "25 Okt",
    mingguKe: 4,
    shift: "Malam",
    jam: "23:00 - 07:00 WIB",
  },
  {
    hari: "Kamis",
    tanggal: "26 Okt",
    mingguKe: 4,
    shift: "Libur",
  },
];

export default function JadwalScreen() {
  const [bulanIndex, setBulanIndex] = useState(1);
  const [tanggalAktif, setTanggalAktif] = useState(23);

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
        <PilihHari tanggalAktif={tanggalAktif} onSelect={setTanggalAktif} />
      </View>

      <View className="mt-4">
        {JADWAL_LIST.map((item, index) => (
          <View
            className={index === 0 ? "" : "mt-4"}
            key={`${item.hari}-${item.tanggal}`}
          >
            <KartuJadwal
              hari={item.hari}
              jam={item.jam}
              mingguKe={item.mingguKe}
              shift={item.shift}
              status={item.status}
              tanggal={item.tanggal}
            />
          </View>
        ))}
      </View>

      <View className="mt-4">
        <LokasiKantor
          image={FACTORY_IMAGE_URL}
          showIcon={false}
          teks={FACTORY_OVERLAY_TEXT}
        />
      </View>
    </ScrollView>
  );
}
