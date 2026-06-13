import { Tabs } from "expo-router";
import {
  CalendarDays,
  ClipboardList,
  FileText,
  House,
  type LucideIcon,
} from "lucide-react-native";

import { KaryawanTopBar } from "@/components/layout/KaryawanTopBar";

const PRIMARY_COLOR = "#1A3C6E";
const INACTIVE_COLOR = "#9CA3AF";
const ICON_STROKE_WIDTH = 2.4;

type KaryawanTabItem = {
  name: string;
  title: string;
  icon: LucideIcon;
};

const KARYAWAN_TABS: KaryawanTabItem[] = [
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

export function KaryawanBottomTabs() {
  return (
    <Tabs
      screenOptions={({ route }) => ({
        header: () => <KaryawanTopBar routeName={route.name} />,
        headerShown: true,
        tabBarActiveTintColor: PRIMARY_COLOR,
        tabBarInactiveTintColor: INACTIVE_COLOR,
        tabBarLabelStyle: {
          fontSize: 12,
          fontWeight: "600",
        },
        tabBarStyle: {
          height: 60,
          backgroundColor: "#FFFFFF",
          borderTopColor: "#E5E7EB",
          borderTopWidth: 1,
          paddingBottom: 6,
          paddingTop: 6,
        },
      })}
    >
      {KARYAWAN_TABS.map((tab) => {
        const Icon = tab.icon;

        return (
          <Tabs.Screen
            key={tab.name}
            name={tab.name}
            options={{
              title: tab.title,
              tabBarIcon: ({ color, size }) => (
                <Icon
                  color={color}
                  size={size}
                  strokeWidth={ICON_STROKE_WIDTH}
                />
              ),
            }}
          />
        );
      })}
    </Tabs>
  );
}
