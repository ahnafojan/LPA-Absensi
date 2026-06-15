import { Bell, ChevronLeft } from "lucide-react-native";
import { Pressable, Text, View } from "react-native";

import { colors } from "@/styles/colors";

import { profileMenuStyles as styles } from "./profileMenu.styles";

type ProfileHeaderProps = {
  hasUnreadNotifications: boolean;
  onClose: () => void;
  onOpenNotifications: () => void;
};

export function ProfileHeader({
  hasUnreadNotifications,
  onClose,
  onOpenNotifications,
}: ProfileHeaderProps) {
  return (
    <View style={styles.header}>
      <View style={styles.headerTitleGroup}>
        <Pressable
          accessibilityLabel="Tutup profil"
          accessibilityRole="button"
          onPress={onClose}
          style={styles.headerIconButton}
        >
          <ChevronLeft color={colors.primary} size={22} strokeWidth={2.4} />
        </Pressable>
        <Text numberOfLines={1} style={styles.headerTitle}>
          Profil Saya
        </Text>
      </View>

      <Pressable
        accessibilityLabel="Buka notifikasi"
        accessibilityRole="button"
        onPress={onOpenNotifications}
        style={styles.headerIconButton}
      >
        <Bell color={colors.primary} size={22} strokeWidth={2.4} />
        {hasUnreadNotifications ? (
          <View style={styles.notificationDot} />
        ) : null}
      </Pressable>
    </View>
  );
}
