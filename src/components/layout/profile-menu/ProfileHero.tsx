import { Pencil } from "lucide-react-native";
import { Pressable, Text, View } from "react-native";

import { getInitials } from "./profileMenuUtils";
import { profileMenuStyles as styles } from "./profileMenu.styles";

type ProfileHeroProps = {
  displayName: string;
  metaText: string;
  name?: string;
  username?: string;
};

export function ProfileHero({
  displayName,
  metaText,
  name,
  username,
}: ProfileHeroProps) {
  return (
    <View style={styles.profileHero}>
      <View style={styles.avatarArea}>
        <View style={styles.avatarFrame}>
          <Text style={styles.avatarText}>{getInitials(name, username)}</Text>
        </View>
        <Pressable
          accessibilityLabel="Ubah foto profil"
          accessibilityRole="button"
          style={styles.editPhotoButton}
        >
          <Pencil color="#FFFFFF" size={23} strokeWidth={2.6} />
        </Pressable>
      </View>

      <Text numberOfLines={1} style={styles.nameText}>
        {displayName}
      </Text>
      <Text numberOfLines={1} style={styles.metaText}>
        {metaText}
      </Text>
    </View>
  );
}
