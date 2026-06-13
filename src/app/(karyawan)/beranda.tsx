import { ScrollView, View } from "react-native";

import { GreetingCard } from "@/components/beranda/GreetingCard";
import { LokasiKantor } from "@/components/beranda/LokasiKantor";
import { PengumumanShift } from "@/components/beranda/PengumumanShift";
import { RekapBulan } from "@/components/beranda/RekapBulan";
import { StatusAbsensi } from "@/components/beranda/StatusAbsensi";
import { TombolAjukanIzin } from "@/components/beranda/TombolAjukanIzin";
import { useAuthStore } from "@/store/authStore";

export default function BerandaScreen() {
  const username = useAuthStore((state) => state.user?.username ?? "Karyawan");

  return (
    <ScrollView
      className="flex-1 bg-[#F4F6FA]"
      contentContainerClassName="px-6 pb-40 pt-6"
      showsVerticalScrollIndicator={false}
    >
      <GreetingCard username={username} />

      <View className="mt-6">
        <StatusAbsensi />
      </View>

      <View className="mt-8">
        <RekapBulan />
      </View>

      <View className="mt-8">
        <TombolAjukanIzin />
      </View>

      <View className="mt-6">
        <PengumumanShift />
      </View>

      <View className="mt-8">
        <LokasiKantor />
      </View>
    </ScrollView>
  );
}
