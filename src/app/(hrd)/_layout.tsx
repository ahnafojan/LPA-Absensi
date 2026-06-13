import {
  BarChart3,
  ClipboardList,
  LayoutDashboard,
  UsersRound,
} from "lucide-react-native";

import {
  AppBottomTabs,
  type AppHiddenScreen,
  type AppTabItem,
} from "@/components/layout/AppBottomTabs";

const HRD_TABS: AppTabItem[] = [
  {
    name: "dashboard",
    title: "Dashboard",
    icon: LayoutDashboard,
  },
  {
    name: "izin",
    title: "Izin",
    icon: ClipboardList,
  },
  {
    name: "laporan",
    title: "Laporan",
    icon: BarChart3,
  },
  {
    name: "karyawan",
    title: "Karyawan",
    icon: UsersRound,
  },
];

const HRD_HIDDEN_SCREENS: AppHiddenScreen[] = [
  {
    name: "kehadiran",
    title: "Kehadiran",
  },
];

export default function HrdLayout() {
  return <AppBottomTabs hiddenScreens={HRD_HIDDEN_SCREENS} tabs={HRD_TABS} />;
}
