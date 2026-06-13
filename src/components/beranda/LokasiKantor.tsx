import { Image } from "expo-image";
import { MapPin } from "lucide-react-native";
import { StyleSheet, Text, View } from "react-native";

const OFFICE_IMAGE_URL = "https://picsum.photos/500/200";
const OFFICE_OVERLAY_TEXT = "Lokasi Kantor: PT Lucky Print Abadi";

type LokasiKantorProps = {
  image?: string;
  teks?: string;
  showIcon?: boolean;
};

export function LokasiKantor({
  image = OFFICE_IMAGE_URL,
  teks = OFFICE_OVERLAY_TEXT,
  showIcon = true,
}: LokasiKantorProps) {
  return (
    <View
      className="h-[160px] overflow-hidden rounded-2xl bg-white"
      style={styles.cardShadow}
    >
      <Image
        contentFit="cover"
        source={{ uri: image }}
        style={StyleSheet.absoluteFill}
      />
      <View className="absolute inset-0 bg-black/35" />
      <View className="absolute bottom-5 left-5 right-5 flex-row items-center">
        {showIcon ? (
          <MapPin color="#FFFFFF" size={20} strokeWidth={2.6} />
        ) : null}
        <Text
          className={`${showIcon ? "ml-2" : ""} flex-1 text-[15px] font-bold text-white`}
        >
          {teks}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  cardShadow: {
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 12,
    elevation: 4,
  },
});
