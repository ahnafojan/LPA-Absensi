import {
  CalendarDays,
  ClipboardList,
  FileText,
  House,
} from "lucide-react-native";

import {
  AppBottomTabs,
  type AppTabItem,
} from "@/components/layout/AppBottomTabs";

const KARYAWAN_TABS: AppTabItem[] = [
  {
    name: "beranda",
    title: "Beranda",
    icon: House,
  },
  {
    name: "rekap",
    title: "Rekap",
    icon: FileText,
  },
  {
    name: "jadwal",
    title: "Jadwal",
    icon: CalendarDays,
  },
  {
    name: "izin",
    title: "Izin",
    icon: ClipboardList,
  },
];

export default function KaryawanLayout() {
  return <AppBottomTabs tabs={KARYAWAN_TABS} />;
}
