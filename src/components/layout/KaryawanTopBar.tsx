import { Bell, Menu } from "lucide-react-native";
import { StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

type KaryawanTopBarProps = {
  routeName: string;
};

const PRIMARY_COLOR = "#1A3C6E";

const TITLE_BY_ROUTE: Record<string, string> = {
  beranda: "Beranda",
  rekap: "Rekap",
  jadwal: "Jadwal",
  izin: "Izin",
};

function getTitle(routeName: string) {
  return TITLE_BY_ROUTE[routeName] ?? routeName;
}

export function KaryawanTopBar({ routeName }: KaryawanTopBarProps) {
  return (
    <SafeAreaView
      className="bg-white"
      edges={["top"]}
      style={styles.headerShadow}
    >
      <View className="h-[68px] flex-row items-center justify-between bg-white px-6">
        <View className="flex-row items-center">
          <Menu color={PRIMARY_COLOR} size={24} strokeWidth={2.5} />
          <Text className="ml-4 text-[24px] font-bold text-[#1A3C6E]">
            {getTitle(routeName)}
          </Text>
        </View>

        <View className="relative h-10 w-10 items-center justify-center">
          <Bell color={PRIMARY_COLOR} size={24} strokeWidth={2.4} />
          <View className="absolute right-2 top-1.5 h-2.5 w-2.5 rounded-full bg-[#E74C3C]" />
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  headerShadow: {
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.04,
    shadowRadius: 8,
    elevation: 2,
  },
});
