import { LogOut } from "lucide-react-native";
import { ActivityIndicator, Pressable, Text, View } from "react-native";

import { colors } from "@/styles/colors";

import { profileMenuStyles as styles } from "./profileMenu.styles";

type LogoutConfirmDialogProps = {
  isLoading?: boolean;
  onCancel: () => void;
  onConfirm: () => void;
};

export function LogoutConfirmDialog({
  isLoading = false,
  onCancel,
  onConfirm,
}: LogoutConfirmDialogProps) {
  return (
    <View style={styles.confirmOverlay}>
      <View style={styles.confirmCard}>
        <View style={styles.confirmIconWrap}>
          <LogOut color={colors.danger} size={28} strokeWidth={2.5} />
        </View>
        <Text style={styles.confirmTitle}>Keluar dari akun?</Text>
        <Text style={styles.confirmMessage}>
          Sesi Anda akan diakhiri dan aplikasi kembali ke halaman login.
        </Text>

        <View style={styles.confirmActions}>
          <Pressable
            accessibilityRole="button"
            disabled={isLoading}
            onPress={onCancel}
            style={[styles.cancelButton, isLoading && styles.disabledButton]}
          >
            <Text style={styles.cancelButtonText}>Tidak</Text>
          </Pressable>
          <Pressable
            accessibilityRole="button"
            disabled={isLoading}
            onPress={onConfirm}
            style={[styles.confirmButton, isLoading && styles.disabledButton]}
          >
            {isLoading ? (
              <ActivityIndicator color={colors.white} />
            ) : (
              <Text style={styles.confirmButtonText}>Iya, Logout</Text>
            )}
          </Pressable>
        </View>
      </View>
    </View>
  );
}
