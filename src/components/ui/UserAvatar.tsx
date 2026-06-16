import { Image } from "expo-image";
import { memo, useEffect, useState } from "react";
import { ActivityIndicator, StyleSheet, Text, View } from "react-native";

import { colors } from "@/styles/colors";
import { shadowPresets } from "@/styles/shadows";

type UserAvatarProps = {
  backgroundColor?: string;
  imageUri?: string | null;
  initials: string;
  size?: number;
  textSize?: number;
};

function UserAvatarComponent({
  backgroundColor = colors.primary,
  imageUri,
  initials,
  size = 52,
  textSize = 16,
}: UserAvatarProps) {
  const [isLoading, setIsLoading] = useState(Boolean(imageUri));
  const [hasError, setHasError] = useState(false);
  const shouldRenderImage = Boolean(imageUri) && !hasError;

  useEffect(() => {
    setHasError(false);
    setIsLoading(Boolean(imageUri));
  }, [imageUri]);

  return (
    <View
      style={[
        styles.root,
        {
          backgroundColor,
          borderRadius: size / 2,
          height: size,
          width: size,
        },
      ]}
    >
      {shouldRenderImage ? (
        <>
          <Image
            cachePolicy="memory-disk"
            contentFit="cover"
            onError={() => {
              setHasError(true);
              setIsLoading(false);
            }}
            onLoad={() => {
              setIsLoading(false);
            }}
            source={{ uri: imageUri ?? undefined }}
            style={styles.imageFill}
            transition={180}
          />
          {isLoading ? (
            <View style={styles.loadingOverlay}>
              <ActivityIndicator color={colors.white} size="small" />
            </View>
          ) : null}
        </>
      ) : (
        <Text style={[styles.initials, { fontSize: textSize }]}>{initials}</Text>
      )}
    </View>
  );
}

export const UserAvatar = memo(UserAvatarComponent);

UserAvatar.displayName = "UserAvatar";

const styles = StyleSheet.create({
  imageFill: {
    bottom: 0,
    left: 0,
    position: "absolute",
    right: 0,
    top: 0,
  },
  initials: {
    color: colors.white,
    fontWeight: "800",
  },
  loadingOverlay: {
    alignItems: "center",
    backgroundColor: "rgba(26, 60, 110, 0.22)",
    justifyContent: "center",
    bottom: 0,
    left: 0,
    position: "absolute",
    right: 0,
    top: 0,
  },
  root: {
    alignItems: "center",
    justifyContent: "center",
    overflow: "hidden",
    ...shadowPresets.cardSoft,
  },
});
