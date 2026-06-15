import { CheckCheck } from "lucide-react-native";
import { Text, View } from "react-native";

import { colors } from "@/styles/colors";

import { notificationMenuStyles as styles } from "./notificationMenu.styles";

export function EmptyNotifications() {
  return (
    <View style={styles.emptyState}>
      <CheckCheck color={colors.mutedLight} size={34} strokeWidth={2.3} />
      <Text style={styles.emptyTitle}>Semua sudah dibaca</Text>
      <Text style={styles.emptyDescription}>
        Notifikasi baru akan muncul di sini.
      </Text>
    </View>
  );
}
