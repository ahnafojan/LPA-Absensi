import { useState } from "react";
import {
  Text,
  TextInput,
  type KeyboardTypeOptions,
  type ReturnKeyTypeOptions,
  type TextInputProps,
  View,
} from "react-native";
import type { LucideIcon } from "lucide-react-native";

import { colors } from "@/styles/colors";

import { profileMenuStyles as styles } from "./profileMenu.styles";

type ProfileFieldProps = {
  editable?: boolean;
  error?: string;
  icon: LucideIcon;
  autoCapitalize?: TextInputProps["autoCapitalize"];
  keyboardType?: KeyboardTypeOptions;
  label: string;
  onChangeText?: (value: string) => void;
  placeholder?: string;
  returnKeyType?: ReturnKeyTypeOptions;
  value: string;
};

export function ProfileField({
  editable = false,
  error,
  icon: Icon,
  autoCapitalize = "words",
  keyboardType = "default",
  label,
  onChangeText,
  placeholder,
  returnKeyType = "next",
  value,
}: ProfileFieldProps) {
  const [isFocused, setIsFocused] = useState(false);

  return (
    <View style={styles.fieldGroup}>
      <Text style={styles.fieldLabel}>{label}</Text>
      <View
        style={[
          styles.fieldBox,
          editable && styles.fieldBoxEditing,
          isFocused && styles.fieldBoxFocused,
          error && styles.fieldBoxError,
        ]}
      >
        <Icon color={colors.icon} size={22} strokeWidth={2.3} />
        {editable ? (
          <TextInput
            autoCapitalize={autoCapitalize}
            autoCorrect={false}
            keyboardType={keyboardType}
            onBlur={() => {
              setIsFocused(false);
            }}
            onChangeText={onChangeText}
            onFocus={() => {
              setIsFocused(true);
            }}
            placeholder={placeholder ?? label}
            placeholderTextColor={colors.mutedLight}
            returnKeyType={returnKeyType}
            style={styles.fieldInput}
            value={value}
          />
        ) : (
          <Text numberOfLines={1} style={styles.fieldValue}>
            {value}
          </Text>
        )}
      </View>
      {error ? <Text style={styles.fieldErrorText}>{error}</Text> : null}
    </View>
  );
}
