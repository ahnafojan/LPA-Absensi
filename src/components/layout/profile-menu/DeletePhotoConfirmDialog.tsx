import { ActivityIndicator, Pressable, Text, View } from "react-native";
import { Trash2 } from "lucide-react-native";

import { colors } from "@/styles/colors";

import { profileMenuStyles as styles } from "./profileMenu.styles";

type DeletePhotoConfirmDialogProps = {
  isLoading?: boolean;
  onCancel: () => void;
  onConfirm: () => void;
};

export function DeletePhotoConfirmDialog({
  isLoading = false,
  onCancel,
  onConfirm,
}: DeletePhotoConfirmDialogProps) {
  return (
    <View style={styles.confirmOverlay}>
      <View style={styles.confirmCard}>
        <View style={styles.confirmIconWrap}>
          <Trash2 color={colors.danger} size={28} strokeWidth={2.5} />
        </View>
        <Text style={styles.confirmTitle}>Hapus foto profil?</Text>
        <Text style={styles.confirmMessage}>
          Foto akan dihapus dan avatar kembali memakai inisial nama.
        </Text>

        <View style={styles.confirmActions}>
          <Pressable
            accessibilityRole="button"
            disabled={isLoading}
            onPress={onCancel}
            style={[styles.cancelButton, isLoading && styles.disabledButton]}
          >
            <Text style={styles.cancelButtonText}>Batal</Text>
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
              <Text style={styles.confirmButtonText}>Hapus Foto</Text>
            )}
          </Pressable>
        </View>
      </View>
    </View>
  );
}
