import { Bell } from "lucide-react-native";
import { Text, View } from "react-native";

import type { AuthRole } from "@/services/authService";
import { colors } from "@/styles/colors";

import { notificationMenuStyles as styles } from "./notificationMenu.styles";

type NotificationSummaryProps = {
  role: AuthRole | null;
};

export function NotificationSummary({ role }: NotificationSummaryProps) {
  return (
    <View style={styles.summaryCard}>
      <View style={styles.summaryIcon}>
        <Bell color={colors.primary} size={24} strokeWidth={2.4} />
      </View>
      <View style={styles.summaryText}>
        <Text style={styles.summaryTitle}>
          {role === "hrd" ? "Pantau aktivitas HRD" : "Info absensi Anda"}
        </Text>
        <Text style={styles.summaryDescription}>
          Notifikasi penting ditampilkan paling atas agar cepat ditindaklanjuti.
        </Text>
      </View>
    </View>
  );
}
