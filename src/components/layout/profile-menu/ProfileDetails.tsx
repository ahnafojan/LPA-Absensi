import { AtSign, Briefcase, Building2, Hash, User } from "lucide-react-native";
import { View } from "react-native";

import type { AuthUser } from "@/services/authService";

import { ProfileField } from "./ProfileField";
import { profileMenuStyles as styles } from "./profileMenu.styles";
import type {
  ProfileEditableField,
  ProfileFormErrors,
  ProfileFormValues,
} from "./profileMenu.types";

type ProfileDetailsProps = {
  canEditWorkFields?: boolean;
  editable?: boolean;
  errors?: ProfileFormErrors;
  formValues?: ProfileFormValues;
  onChangeField?: (field: ProfileEditableField, value: string) => void;
  user: AuthUser | null;
};

const profileFields = [
  {
    field: "name",
    icon: User,
    label: "Nama lengkap",
    placeholder: "Nama lengkap",
  },
  {
    autoCapitalize: "none",
    field: "username",
    icon: AtSign,
    label: "Username",
    placeholder: "Username",
  },
  {
    field: "divisi",
    icon: Building2,
    label: "Divisi",
    placeholder: "Divisi",
  },
  {
    field: "jabatan",
    icon: Briefcase,
    label: "Jabatan",
    placeholder: "Jabatan",
  },
  {
    field: "nik",
    icon: Hash,
    keyboardType: "number-pad",
    label: "NIK",
    placeholder: "NIK",
    returnKeyType: "done",
  },
] as const;

export function ProfileDetails({
  canEditWorkFields = false,
  editable = false,
  errors,
  formValues,
  onChangeField,
  user,
}: ProfileDetailsProps) {
  return (
    <View style={styles.detailCard}>
      {profileFields.map((item) => {
        const isAlwaysEditable =
          item.field === "name" || item.field === "username";
        const isFieldEditable =
          editable && (isAlwaysEditable || canEditWorkFields);
        const value = isFieldEditable
          ? formValues?.[item.field] ?? ""
          : user?.[item.field] || "-";

        return (
          <ProfileField
            autoCapitalize={
              "autoCapitalize" in item ? item.autoCapitalize : undefined
            }
            editable={isFieldEditable}
            error={isFieldEditable ? errors?.[item.field] : undefined}
            icon={item.icon}
            keyboardType={"keyboardType" in item ? item.keyboardType : undefined}
            key={item.field}
            label={item.label}
            onChangeText={(nextValue) => {
              onChangeField?.(item.field, nextValue);
            }}
            placeholder={item.placeholder}
            returnKeyType={
              "returnKeyType" in item ? item.returnKeyType : undefined
            }
            value={value}
          />
        );
      })}
    </View>
  );
}
