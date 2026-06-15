import { Briefcase, Building2, User } from "lucide-react-native";
import { View } from "react-native";

import type { AuthUser } from "@/services/authService";

import { ProfileField } from "./ProfileField";
import { profileMenuStyles as styles } from "./profileMenu.styles";

type ProfileDetailsProps = {
  user: AuthUser | null;
};

export function ProfileDetails({ user }: ProfileDetailsProps) {
  return (
    <View style={styles.detailCard}>
      <ProfileField
        icon={User}
        label="Username"
        value={user?.username ?? "-"}
      />
      <ProfileField
        icon={Building2}
        label="Divisi"
        value={user?.divisi ?? "-"}
      />
      <ProfileField
        icon={Briefcase}
        label="Jabatan"
        value={user?.jabatan ?? "-"}
      />
      <ProfileField icon={User} label="NIK" value={user?.nik ?? "-"} />
    </View>
  );
}
