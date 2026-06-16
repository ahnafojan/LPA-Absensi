import { Image } from "expo-image";
import { MapPin, Navigation } from "lucide-react-native";
import { Linking, Pressable, StyleSheet, Text, View } from "react-native";
import MapView, { Marker } from "react-native-maps";

import { shadows } from "@/styles/shadows";

const OFFICE_NAME = "PT Lucky Print Abadi";
const OFFICE_OVERLAY_TEXT = `Lokasi Kantor: ${OFFICE_NAME}`;
const OFFICE_COORDINATE = {
  latitude: -6.282867270221203,
  longitude: 107.11255966485541,
};
const MAP_DELTA = {
  latitudeDelta: 0.006,
  longitudeDelta: 0.006,
};

type LokasiKantorProps = {
  image?: string;
  latitude?: number;
  longitude?: number;
  markerTitle?: string;
  teks?: string;
  showIcon?: boolean;
};

export function LokasiKantor({
  image,
  latitude = OFFICE_COORDINATE.latitude,
  longitude = OFFICE_COORDINATE.longitude,
  markerTitle = "PT Lucky Print Abadi",
  teks = OFFICE_OVERLAY_TEXT,
  showIcon = true,
}: LokasiKantorProps) {
  const coordinate = {
    latitude,
    longitude,
  };
  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${latitude},${longitude}`;

  const handleOpenMaps = () => {
    void Linking.openURL(mapsUrl);
  };

  if (image) {
    return (
      <View
        className="h-[160px] overflow-hidden rounded-2xl bg-white"
        style={shadows.card}
      >
        <Image
          contentFit="cover"
          source={{ uri: image }}
          style={StyleSheet.absoluteFill}
        />
        <View className="absolute inset-0 bg-black/35" />
        <View className="absolute bottom-5 left-5 right-5 flex-row items-center rounded-full bg-black/45 px-4 py-3">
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

  return (
    <View style={[styles.card, shadows.card]}>
      <View style={styles.header}>
        <View style={styles.headerIcon}>
          <MapPin color="#1A3C6E" size={21} strokeWidth={2.7} />
        </View>
        <View style={styles.headerTextWrap}>
          <Text style={styles.eyebrow}>Lokasi Kantor</Text>
          <Text numberOfLines={1} style={styles.headerTitle}>
            {markerTitle}
          </Text>
        </View>
      </View>

      <View style={styles.mapFrame}>
        <MapView
          initialRegion={{
            ...coordinate,
            ...MAP_DELTA,
          }}
          loadingBackgroundColor="#EEF3FA"
          loadingEnabled
          loadingIndicatorColor="#1A3C6E"
          mapPadding={styles.mapPadding}
          showsCompass={false}
          showsMyLocationButton={false}
          style={StyleSheet.absoluteFill}
          toolbarEnabled
          zoomControlEnabled
        >
          <Marker coordinate={coordinate} title={markerTitle}>
            <View style={styles.markerOuter}>
              <View style={styles.markerInner}>
                <MapPin color="#FFFFFF" size={20} strokeWidth={3} />
              </View>
            </View>
          </Marker>
        </MapView>

        <View pointerEvents="none" style={styles.mapBadge}>
          <Text style={styles.mapBadgeText}>PT LPA</Text>
        </View>
      </View>

      <View style={styles.footer}>
        <View style={styles.footerTextWrap}>
          <Text numberOfLines={1} style={styles.locationText}>
            {teks.replace("Lokasi Kantor: ", "")}
          </Text>
          <Text numberOfLines={1} style={styles.coordinateText}>
            {latitude.toFixed(6)}, {longitude.toFixed(6)}
          </Text>
        </View>

        <Pressable
          accessibilityRole="button"
          hitSlop={8}
          onPress={handleOpenMaps}
          style={styles.routeButton}
        >
          <Navigation color="#FFFFFF" size={17} strokeWidth={2.6} />
          <Text style={styles.routeText}>Rute</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#FFFFFF",
    borderColor: "#E5E7EB",
    borderRadius: 18,
    borderWidth: StyleSheet.hairlineWidth,
    overflow: "hidden",
  },
  coordinateText: {
    color: "#8A94A6",
    fontSize: 12,
    fontWeight: "700",
    marginTop: 2,
  },
  eyebrow: {
    color: "#8A94A6",
    fontSize: 12,
    fontWeight: "800",
    textTransform: "uppercase",
  },
  footer: {
    alignItems: "center",
    flexDirection: "row",
    paddingHorizontal: 14,
    paddingVertical: 13,
  },
  footerTextWrap: {
    flex: 1,
    minWidth: 0,
    paddingRight: 12,
  },
  header: {
    alignItems: "center",
    flexDirection: "row",
    padding: 14,
    paddingBottom: 12,
  },
  headerIcon: {
    alignItems: "center",
    backgroundColor: "#EAF1FF",
    borderRadius: 12,
    height: 42,
    justifyContent: "center",
    marginRight: 12,
    width: 42,
  },
  headerTextWrap: {
    flex: 1,
    minWidth: 0,
  },
  headerTitle: {
    color: "#1A1A2E",
    fontSize: 17,
    fontWeight: "800",
    marginTop: 2,
  },
  locationText: {
    color: "#1A1A2E",
    fontSize: 14,
    fontWeight: "800",
  },
  mapBadge: {
    backgroundColor: "rgba(26, 60, 110, 0.92)",
    borderRadius: 999,
    left: 12,
    paddingHorizontal: 10,
    paddingVertical: 6,
    position: "absolute",
    top: 12,
  },
  mapBadgeText: {
    color: "#FFFFFF",
    fontSize: 11,
    fontWeight: "900",
  },
  mapFrame: {
    backgroundColor: "#EEF3FA",
    height: 165,
    marginHorizontal: 14,
    overflow: "hidden",
    borderRadius: 16,
  },
  mapPadding: {
    bottom: 32,
    left: 16,
    right: 16,
    top: 32,
  },
  markerInner: {
    alignItems: "center",
    backgroundColor: "#1A3C6E",
    borderRadius: 16,
    height: 32,
    justifyContent: "center",
    width: 32,
  },
  markerOuter: {
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    borderRadius: 21,
    height: 42,
    justifyContent: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.18,
    shadowRadius: 8,
    width: 42,
    elevation: 6,
  },
  routeButton: {
    alignItems: "center",
    backgroundColor: "#1A3C6E",
    borderRadius: 999,
    flexDirection: "row",
    height: 40,
    justifyContent: "center",
    paddingHorizontal: 14,
  },
  routeText: {
    color: "#FFFFFF",
    fontSize: 13,
    fontWeight: "800",
    marginLeft: 6,
  },
});
