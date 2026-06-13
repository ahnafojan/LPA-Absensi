import type { ReactNode } from "react";
import { Pressable, Text } from "react-native";
import { router, type Href } from "expo-router";
import { ClipboardList } from "lucide-react-native";

const IZIN_HREF = "/(karyawan)/izin" as Href;

type TombolAjukanIzinProps = {
  label?: string;
  icon?: ReactNode;
  onPress?: () => void;
};

export function TombolAjukanIzin({
  label = "Ajukan Izin",
  icon,
  onPress,
}: TombolAjukanIzinProps) {
  return (
    <Pressable
      accessibilityRole="button"
      className="h-[52px] w-full flex-row items-center justify-center rounded-2xl bg-[#F5A623]"
      onPress={onPress ?? (() => router.push(IZIN_HREF))}
    >
      {icon ?? <ClipboardList color="#3F3320" size={22} strokeWidth={2.5} />}
      <Text className="ml-3 text-[16px] font-bold text-[#3F3320]">
        {label}
      </Text>
    </Pressable>
  );
}
