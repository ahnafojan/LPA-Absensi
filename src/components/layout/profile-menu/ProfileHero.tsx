import { Image } from "expo-image";
import { Camera, Trash2 } from "lucide-react-native";
import { ActivityIndicator, Pressable, Text, View } from "react-native";

import { colors } from "@/styles/colors";

import { getInitials } from "./profileMenuUtils";
import { profileMenuStyles as styles } from "./profileMenu.styles";

type ProfileHeroProps = {
  displayName: string;
  isPhotoLoading?: boolean;
  metaText: string;
  name?: string;
  onDeletePhoto?: () => void;
  onPickPhoto: () => void;
  photoUri?: string | null;
  username?: string;
};

export function ProfileHero({
  displayName,
  isPhotoLoading = false,
  metaText,
  name,
  onDeletePhoto,
  onPickPhoto,
  photoUri,
  username,
}: ProfileHeroProps) {
  return (
    <View style={styles.profileHero}>
      <View style={styles.avatarArea}>
        <View style={styles.avatarFrame}>
          {photoUri ? (
            <Image
              cachePolicy="memory-disk"
              contentFit="cover"
              source={{ uri: photoUri }}
              style={styles.avatarImage}
              transition={180}
            />
          ) : (
            <Text style={styles.avatarText}>{getInitials(name, username)}</Text>
          )}
        </View>
        <Pressable
          accessibilityLabel="Ubah foto profil"
          accessibilityRole="button"
          disabled={isPhotoLoading}
          onPress={onPickPhoto}
          style={styles.editPhotoButton}
        >
          {isPhotoLoading ? (
            <ActivityIndicator color={colors.white} size="small" />
          ) : (
            <Camera color={colors.white} size={16} strokeWidth={2.6} />
          )}
        </Pressable>
        {photoUri && onDeletePhoto ? (
          <Pressable
            accessibilityLabel="Hapus foto profil"
            accessibilityRole="button"
            disabled={isPhotoLoading}
            onPress={onDeletePhoto}
            style={styles.deletePhotoButton}
          >
            <Trash2 color={colors.white} size={15} strokeWidth={2.5} />
          </Pressable>
        ) : null}
      </View>

      <View style={styles.heroTextGroup}>
        <Text numberOfLines={1} style={styles.nameText}>
          {displayName}
        </Text>
        <Text numberOfLines={1} style={styles.metaText}>
          {metaText}
        </Text>
      </View>
    </View>
  );
}
