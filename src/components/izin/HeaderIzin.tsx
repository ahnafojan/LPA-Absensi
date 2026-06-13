import { CirclePlus as PlusCircle } from "lucide-react-native";
import { Text, View } from "react-native";

import { TombolAjukanIzin } from "@/components/beranda/TombolAjukanIzin";

type HeaderIzinProps = {
  onAjukanIzin: () => void;
};

export function HeaderIzin({ onAjukanIzin }: HeaderIzinProps) {
  return (
    <View className="rounded-2xl bg-[#1A3C6E] p-5">
      <Text className="text-[18px] font-bold text-white">Pengajuan Izin</Text>
      <Text className="mt-4 text-[14px] font-medium leading-6 text-white/70">
        Kelola perizinan kerja Anda dengan mudah dan transparan.
      </Text>

      <View className="mt-8">
        <TombolAjukanIzin
          icon={<PlusCircle color="#3F3320" size={22} strokeWidth={2.5} />}
          label="Ajukan Izin Baru"
          onPress={onAjukanIzin}
        />
      </View>
    </View>
  );
}
