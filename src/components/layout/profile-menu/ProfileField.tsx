import { Text, View } from "react-native";
import type { LucideIcon } from "lucide-react-native";

import { colors } from "@/styles/colors";

import { profileMenuStyles as styles } from "./profileMenu.styles";

type ProfileFieldProps = {
  icon: LucideIcon;
  label: string;
  value: string;
};

export function ProfileField({ icon: Icon, label, value }: ProfileFieldProps) {
  return (
    <View style={styles.fieldGroup}>
      <Text style={styles.fieldLabel}>{label}</Text>
      <View style={styles.fieldBox}>
        <Icon color={colors.icon} size={22} strokeWidth={2.3} />
        <Text numberOfLines={1} style={styles.fieldValue}>
          {value}
        </Text>
      </View>
    </View>
  );
}
