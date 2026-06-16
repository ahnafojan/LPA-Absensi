import { Camera, Images, Trash2 } from "lucide-react-native";
import { Pressable, Text, View } from "react-native";

import { colors } from "@/styles/colors";

import { profileMenuStyles as styles } from "./profileMenu.styles";

type ProfilePhotoSheetProps = {
  hasPhoto: boolean;
  isLoading?: boolean;
  onClose: () => void;
  onDeletePhoto: () => void;
  onOpenCamera: () => void;
  onOpenGallery: () => void;
};

export function ProfilePhotoSheet({
  hasPhoto,
  isLoading = false,
  onClose,
  onDeletePhoto,
  onOpenCamera,
  onOpenGallery,
}: ProfilePhotoSheetProps) {
  return (
    <View style={styles.photoSheetOverlay}>
      <Pressable
        accessibilityLabel="Tutup pilihan foto profil"
        accessibilityRole="button"
        disabled={isLoading}
        onPress={onClose}
        style={styles.photoSheetBackdrop}
      />

      <View style={styles.photoSheetCard}>
        <View style={styles.photoSheetHandle} />
        <Text style={styles.photoSheetTitle}>Ubah Foto Profil</Text>
        <Text style={styles.photoSheetCaption}>
          Pilih sumber foto yang ingin digunakan.
        </Text>

        <View style={styles.photoSheetGrid}>
          <Pressable
            accessibilityRole="button"
            disabled={isLoading}
            onPress={onOpenCamera}
            style={[styles.photoSheetOption, isLoading && styles.disabledButton]}
          >
            <View style={styles.photoSheetIconWrap}>
              <Camera color={colors.primary} size={22} strokeWidth={2.4} />
            </View>
            <Text style={styles.photoSheetOptionLabel}>Kamera</Text>
            <Text style={styles.photoSheetOptionHint}>Ambil foto baru</Text>
          </Pressable>

          <Pressable
            accessibilityRole="button"
            disabled={isLoading}
            onPress={onOpenGallery}
            style={[styles.photoSheetOption, isLoading && styles.disabledButton]}
          >
            <View
              style={[
                styles.photoSheetIconWrap,
                styles.photoSheetIconWrapAccent,
              ]}
            >
              <Images color={colors.accent} size={22} strokeWidth={2.4} />
            </View>
            <Text style={styles.photoSheetOptionLabel}>Galeri</Text>
            <Text style={styles.photoSheetOptionHint}>Pilih dari perangkat</Text>
          </Pressable>
        </View>

        {hasPhoto ? (
          <Pressable
            accessibilityRole="button"
            disabled={isLoading}
            onPress={onDeletePhoto}
            style={[
              styles.photoSheetDeleteButton,
              isLoading && styles.disabledButton,
            ]}
          >
            <Trash2 color={colors.danger} size={18} strokeWidth={2.4} />
            <Text style={styles.photoSheetDeleteText}>Hapus Foto Saat Ini</Text>
          </Pressable>
        ) : null}

        <Pressable
          accessibilityRole="button"
          disabled={isLoading}
          onPress={onClose}
          style={[styles.photoSheetDismissButton, isLoading && styles.disabledButton]}
        >
          <Text style={styles.photoSheetDismissText}>Batal</Text>
        </Pressable>
      </View>
    </View>
  );
}
