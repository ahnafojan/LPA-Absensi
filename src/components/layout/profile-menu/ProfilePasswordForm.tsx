import { Eye, EyeOff, KeyRound, Lock, ShieldCheck } from "lucide-react-native";
import { useState } from "react";
import {
  ActivityIndicator,
  Pressable,
  Text,
  TextInput,
  View,
} from "react-native";
import type { LucideIcon } from "lucide-react-native";

import { colors } from "@/styles/colors";

import { profileMenuStyles as styles } from "./profileMenu.styles";
import type {
  PasswordFormErrors,
  PasswordFormField,
  PasswordFormValues,
} from "./profileMenu.types";

type PasswordFieldConfig = {
  field: PasswordFormField;
  icon: LucideIcon;
  label: string;
  placeholder: string;
};

type ProfilePasswordFormProps = {
  errors: PasswordFormErrors;
  isLoading?: boolean;
  onCancel: () => void;
  onChangeField: (field: PasswordFormField, value: string) => void;
  onSubmit: () => void;
  values: PasswordFormValues;
};

const passwordFields: PasswordFieldConfig[] = [
  {
    field: "currentPassword",
    icon: Lock,
    label: "Password saat ini",
    placeholder: "Masukkan password lama",
  },
  {
    field: "newPassword",
    icon: KeyRound,
    label: "Password baru",
    placeholder: "Masukkan password baru",
  },
  {
    field: "confirmPassword",
    icon: ShieldCheck,
    label: "Konfirmasi password",
    placeholder: "Ulangi password baru",
  },
];

export function ProfilePasswordForm({
  errors,
  isLoading = false,
  onCancel,
  onChangeField,
  onSubmit,
  values,
}: ProfilePasswordFormProps) {
  const [visibleFields, setVisibleFields] = useState<
    Partial<Record<PasswordFormField, boolean>>
  >({});

  return (
    <View style={styles.passwordCard}>
      <View style={styles.passwordHeader}>
        <Text style={styles.passwordTitle}>Ubah Password</Text>
        <Text style={styles.passwordCaption}>
          Gunakan password baru yang tidak mudah ditebak.
        </Text>
      </View>

      {passwordFields.map((item) => {
        const Icon = item.icon;
        const isVisible = visibleFields[item.field] === true;
        const ToggleIcon = isVisible ? EyeOff : Eye;

        return (
          <View key={item.field} style={styles.passwordFieldGroup}>
            <Text style={styles.fieldLabel}>{item.label}</Text>
            <View
              style={[
                styles.passwordFieldBox,
                errors[item.field] && styles.fieldBoxError,
              ]}
            >
              <Icon color={colors.icon} size={20} strokeWidth={2.3} />
              <TextInput
                autoCapitalize="none"
                autoCorrect={false}
                editable={!isLoading}
                onChangeText={(nextValue) => {
                  onChangeField(item.field, nextValue);
                }}
                placeholder={item.placeholder}
                placeholderTextColor={colors.mutedLight}
                secureTextEntry={!isVisible}
                style={styles.passwordInput}
                value={values[item.field]}
              />
              <Pressable
                accessibilityLabel={
                  isVisible ? "Sembunyikan password" : "Tampilkan password"
                }
                accessibilityRole="button"
                disabled={isLoading}
                onPress={() => {
                  setVisibleFields((currentValue) => ({
                    ...currentValue,
                    [item.field]: !isVisible,
                  }));
                }}
                style={styles.passwordToggle}
              >
                <ToggleIcon color={colors.icon} size={20} strokeWidth={2.3} />
              </Pressable>
            </View>
            {errors[item.field] ? (
              <Text style={styles.fieldErrorText}>{errors[item.field]}</Text>
            ) : null}
          </View>
        );
      })}

      <View style={styles.passwordActions}>
        <Pressable
          accessibilityRole="button"
          disabled={isLoading}
          onPress={onCancel}
          style={[styles.secondaryActionButton, isLoading && styles.disabledButton]}
        >
          <Text style={styles.secondaryActionTextCentered}>Batal</Text>
        </Pressable>
        <Pressable
          accessibilityRole="button"
          disabled={isLoading}
          onPress={onSubmit}
          style={[styles.primaryActionButton, isLoading && styles.disabledButton]}
        >
          {isLoading ? (
            <ActivityIndicator color={colors.white} />
          ) : (
            <Text style={styles.primaryActionTextCentered}>Simpan</Text>
          )}
        </Pressable>
      </View>
    </View>
  );
}
