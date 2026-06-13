import { StyleSheet, Text, View } from "react-native";

import type { RiwayatItem as RiwayatItemData } from "@/services/rekapService";

type RiwayatItemProps = {
  item: RiwayatItemData;
};

type PillTheme = {
  label: string;
  backgroundColor: string;
  textColor: string;
};

const PILL_THEME: Record<RiwayatItemData["tipe"], PillTheme> = {
  hadir: {
    label: "HADIR",
    backgroundColor: "#E6F7ED",
    textColor: "#0E8A3A",
  },
  terlambat: {
    label: "TERLAMBAT",
    backgroundColor: "#FDEDEC",
    textColor: "#C51616",
  },
  izin: {
    label: "IZIN",
    backgroundColor: "#FFF3DF",
    textColor: "#B45309",
  },
  alfa: {
    label: "ALFA",
    backgroundColor: "#F3F4F6",
    textColor: "#6B7280",
  },
};

function getTanggalAngka(tanggal: string) {
  const tanggalParts = tanggal.split("-");
  return tanggalParts[2] ?? tanggal;
}

function StatusPill({ tipe }: { tipe: RiwayatItemData["tipe"] }) {
  const theme = PILL_THEME[tipe];

  return (
    <View
      className="rounded-full px-3 py-1"
      style={{ backgroundColor: theme.backgroundColor }}
    >
      <Text className="text-[11px] font-bold" style={{ color: theme.textColor }}>
        {theme.label}
      </Text>
    </View>
  );
}

export function RiwayatItem({ item }: RiwayatItemProps) {
  const isTerlambat = item.tipe === "terlambat";
  const isIzin = item.tipe === "izin";
  const title = isIzin ? "Keperluan Izin" : "Jam Masuk - Pulang";
  const detail = isIzin
    ? (item.keterangan ?? "Izin")
    : `${item.jamMasuk ?? "-"} \u2192 ${item.jamPulang ?? "-"}`;

  return (
    <View
      className="flex-row items-center rounded-xl bg-white p-3"
      style={styles.cardShadow}
    >
      <View className="h-11 w-11 items-center justify-center rounded-lg bg-[#F4F6FA]">
        <Text className="text-[10px] font-bold uppercase text-[#6B7280]">
          {item.bulanSingkat}
        </Text>
        <Text className="mt-0.5 text-[16px] font-bold text-[#1A1A2E]">
          {getTanggalAngka(item.tanggal)}
        </Text>
      </View>

      <View className="ml-4 flex-1 pr-3">
        <Text className="text-[14px] font-bold text-[#1A1A2E]">{title}</Text>
        {isIzin ? (
          <Text className="mt-2 text-[15px] italic text-[#6B7280]">
            {detail}
          </Text>
        ) : (
          <Text className="mt-2 text-[15px] font-medium text-[#1A1A2E]">
            <Text style={{ color: isTerlambat ? "#E74C3C" : "#1A1A2E" }}>
              {item.jamMasuk ?? "-"}
            </Text>
            <Text> {"\u2192"} </Text>
            <Text>{item.jamPulang ?? "-"}</Text>
          </Text>
        )}
      </View>

      <StatusPill tipe={item.tipe} />
    </View>
  );
}

const styles = StyleSheet.create({
  cardShadow: {
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 10,
    elevation: 2,
  },
});
