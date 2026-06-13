import { useState } from "react";
import {
  Pressable,
  Text,
  TextInput,
  type TextInputProps,
  View,
} from "react-native";
import { Eye, EyeOff, type LucideIcon } from "lucide-react-native";

interface InputProps {
  label: string;
  placeholder: string;
  icon: LucideIcon;
  secureTextEntry?: boolean;
  showPasswordToggle?: boolean;
  value: string;
  onChangeText: (text: string) => void;
  error?: string;
}

export function Input({
  label,
  placeholder,
  icon: Icon,
  secureTextEntry = false,
  showPasswordToggle = false,
  value,
  onChangeText,
  error,
}: InputProps) {
  const [isFocused, setIsFocused] = useState(false);
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);

  const ToggleIcon = isPasswordVisible ? EyeOff : Eye;
  const shouldHideText =
    showPasswordToggle && secureTextEntry ? !isPasswordVisible : secureTextEntry;
  const borderClassName = error
    ? "border-[#E74C3C]"
    : isFocused
      ? "border-[#1A3C6E]"
      : "border-[#E5E7EB]";

  const textInputProps: TextInputProps = {
    autoCapitalize: "none",
    autoCorrect: false,
    placeholder,
    placeholderTextColor: "#9CA3AF",
    secureTextEntry: shouldHideText,
    value,
    onBlur: () => {
      setIsFocused(false);
    },
    onChangeText,
    onFocus: () => {
      setIsFocused(true);
    },
  };

  return (
    <View className="w-full">
      <Text className="mb-2 text-[15px] font-semibold text-[#111827]">
        {label}
      </Text>

      <View
        className={`h-[52px] flex-row items-center rounded-xl border bg-white px-4 ${borderClassName}`}
      >
        <Icon color="#6B7280" size={20} strokeWidth={2} />
        <TextInput
          {...textInputProps}
          className="ml-3 flex-1 text-[16px] text-[#111827]"
        />

        {showPasswordToggle ? (
          <Pressable
            accessibilityLabel={
              isPasswordVisible ? "Sembunyikan kata sandi" : "Tampilkan kata sandi"
            }
            accessibilityRole="button"
            className="ml-3 h-10 w-10 items-center justify-center"
            onPress={() => {
              setIsPasswordVisible((currentValue) => !currentValue);
            }}
          >
            <ToggleIcon color="#6B7280" size={20} strokeWidth={2} />
          </Pressable>
        ) : null}
      </View>

      {error ? (
        <Text className="mt-1 text-xs text-[#E74C3C]">{error}</Text>
      ) : null}
    </View>
  );
}
