import { useEffect, useState } from "react";
import { Plus, SlidersHorizontal } from "lucide-react-native";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";

import { HeaderIzin } from "@/components/izin/HeaderIzin";
import { IzinItem } from "@/components/izin/IzinItem";
import { StatIzin } from "@/components/izin/StatIzin";
import {
  getRiwayatIzin,
  getStatIzin,
  type IzinItem as IzinItemData,
  type StatIzin as StatIzinData,
} from "@/services/izinService";

export default function IzinScreen() {
  const [statIzin, setStatIzin] = useState<StatIzinData | null>(null);
  const [riwayatIzin, setRiwayatIzin] = useState<IzinItemData[]>([]);

  useEffect(() => {
    let isMounted = true;

    async function fetchIzin() {
      const [statResponse, riwayatResponse] = await Promise.all([
        getStatIzin(),
        getRiwayatIzin(),
      ]);

      if (isMounted) {
        setStatIzin(statResponse);
        setRiwayatIzin(riwayatResponse);
      }
    }

    fetchIzin();

    return () => {
      isMounted = false;
    };
  }, []);

  return (
    <View className="flex-1 bg-[#F4F6FA]">
      <ScrollView
        className="flex-1 bg-[#F4F6FA]"
        contentContainerClassName="px-5 pb-40 pt-6"
        showsVerticalScrollIndicator={false}
      >
        <HeaderIzin />

        <View className="mt-4">
          <StatIzin
            sisaCuti={statIzin?.sisaCuti ?? 0}
            totalIzin={statIzin?.totalIzin ?? 0}
          />
        </View>

        <View className="mt-8">
          <View className="flex-row items-center justify-between">
            <Text className="text-[20px] font-bold text-[#1A1A2E]">
              Riwayat Pengajuan
            </Text>
            <SlidersHorizontal color="#1A1A2E" size={22} strokeWidth={2.4} />
          </View>

          <View className="mt-4">
            {riwayatIzin.map((item, index) => (
              <View className={index === 0 ? "" : "mt-4"} key={item.id}>
                <IzinItem item={item} />
              </View>
            ))}
          </View>
        </View>
      </ScrollView>

      <Pressable
        accessibilityRole="button"
        className="h-14 w-14 items-center justify-center rounded-full bg-[#1A3C6E]"
        style={styles.fab}
      >
        <Plus color="#FFFFFF" size={30} strokeWidth={2.8} />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  fab: {
    position: "absolute",
    bottom: 116,
    right: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.18,
    shadowRadius: 12,
    elevation: 6,
  },
});
