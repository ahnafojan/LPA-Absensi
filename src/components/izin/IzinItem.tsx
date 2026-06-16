import {
  CalendarX,
  Heart,
  Thermometer,
  Umbrella,
} from "lucide-react-native";
import { Text, View } from "react-native";

import type {
  IzinItem as IzinItemData,
  StatusIzin,
  TipeIzin,
} from "@/services/izinService";
import { shadows } from "@/styles/shadows";

type IzinItemProps = {
  item: IzinItemData;
};

type TypeTheme = {
  backgroundColor: string;
  iconColor: string;
};

type StatusTheme = {
  label: string;
  backgroundColor: string;
  textColor: string;
};

const TYPE_THEME: Record<TipeIzin, TypeTheme> = {
  sakit: {
    backgroundColor: "#FFF3DF",
    iconColor: "#B45309",
  },
  cuti: {
    backgroundColor: "#ECE7FF",
    iconColor: "#6D5BD0",
  },
  keperluan_pribadi: {
    backgroundColor: "#FDEDEC",
    iconColor: "#C51616",
  },
  duka: {
    backgroundColor: "#E5E7EB",
    iconColor: "#6B7280",
  },
  lainnya: {
    backgroundColor: "#F4F6FA",
    iconColor: "#6B7280",
  },
};

const STATUS_THEME: Record<StatusIzin, StatusTheme> = {
  menunggu: {
    label: "Menunggu",
    backgroundColor: "#FFF3DF",
    textColor: "#835500",
  },
  disetujui: {
    label: "Disetujui",
    backgroundColor: "#E6F7ED",
    textColor: "#0E8A3A",
  },
  ditolak: {
    label: "Ditolak",
    backgroundColor: "#FDEDEC",
    textColor: "#C51616",
  },
};

function getTanggalIzin(item: IzinItemData) {
  const tanggalMulai = formatDateLabel(item.tanggalMulai);

  if (item.tanggalSelesai) {
    return `${tanggalMulai} - ${formatDateLabel(item.tanggalSelesai)}`;
  }

  return tanggalMulai;
}

function formatDateLabel(value: string) {
  const dateOnlyPattern = /^\d{4}-\d{2}-\d{2}$/;

  if (!dateOnlyPattern.test(value)) {
    return value;
  }

  const [year, month, day] = value.split("-").map(Number);
  const date = new Date(year, month - 1, day);

  if (Number.isNaN(date.getTime())) {
    return value;
  }

  return date.toLocaleDateString("id-ID", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

function TypeIcon({ tipe, color }: { tipe: TipeIzin; color: string }) {
  if (tipe === "sakit") {
    return <Thermometer color={color} size={22} strokeWidth={2.4} />;
  }

  if (tipe === "cuti") {
    return <Umbrella color={color} size={22} strokeWidth={2.4} />;
  }

  if (tipe === "keperluan_pribadi") {
    return <CalendarX color={color} size={22} strokeWidth={2.4} />;
  }

  return <Heart color={color} size={22} strokeWidth={2.4} />;
}

function StatusPill({ status }: { status: StatusIzin }) {
  const theme = STATUS_THEME[status];

  return (
    <View
      className="rounded-full px-3 py-1"
      style={{ backgroundColor: theme.backgroundColor }}
    >
      <Text className="text-[12px] font-bold" style={{ color: theme.textColor }}>
        {theme.label}
      </Text>
    </View>
  );
}

export function IzinItem({ item }: IzinItemProps) {
  const typeTheme = TYPE_THEME[item.tipe];

  return (
    <View
      className="flex-row items-center rounded-xl bg-white p-3"
      style={shadows.cardSoft}
    >
      <View
        className="h-11 w-11 items-center justify-center rounded-full"
        style={{ backgroundColor: typeTheme.backgroundColor }}
      >
        <TypeIcon color={typeTheme.iconColor} tipe={item.tipe} />
      </View>

      <View className="ml-3 flex-1 pr-3">
        <Text className="text-[14px] font-bold text-[#1A1A2E]">
          {item.label}
        </Text>
        <Text className="mt-1 text-[13px] font-medium text-[#6B7280]">
          {getTanggalIzin(item)}
        </Text>
      </View>

      <StatusPill status={item.status} />
    </View>
  );
}
