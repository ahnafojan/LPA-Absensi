import { CheckCheck, ChevronLeft } from "lucide-react-native";
import { Pressable, Text, View } from "react-native";

import { colors } from "@/styles/colors";

import { notificationMenuStyles as styles } from "./notificationMenu.styles";

type NotificationHeaderProps = {
  onClose: () => void;
  onMarkAllRead: () => void;
  unreadCount: number;
};

export function NotificationHeader({
  onClose,
  onMarkAllRead,
  unreadCount,
}: NotificationHeaderProps) {
  return (
    <View style={styles.header}>
      <View style={styles.headerTitleGroup}>
        <Pressable
          accessibilityLabel="Tutup notifikasi"
          accessibilityRole="button"
          onPress={onClose}
          style={styles.headerIconButton}
        >
          <ChevronLeft color={colors.primary} size={22} strokeWidth={2.4} />
        </Pressable>
        <View>
          <Text style={styles.headerTitle}>Notifikasi</Text>
          <Text style={styles.headerSubtitle}>{unreadCount} belum dibaca</Text>
        </View>
      </View>

      <Pressable
        accessibilityLabel="Tandai semua notifikasi sudah dibaca"
        accessibilityRole="button"
        disabled={unreadCount === 0}
        onPress={onMarkAllRead}
        style={[
          styles.markAllButton,
          unreadCount === 0 && styles.disabledButton,
        ]}
      >
        <CheckCheck
          color={unreadCount === 0 ? "#9CA3AF" : colors.primary}
          size={20}
          strokeWidth={2.5}
        />
      </Pressable>
    </View>
  );
}
