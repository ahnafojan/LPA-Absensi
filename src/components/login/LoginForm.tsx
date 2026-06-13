import { useState } from "react";
import {
  ActivityIndicator,
  Pressable,
  Text,
  View,
} from "react-native";
import { Lock, LogIn, User } from "lucide-react-native";

import { Input } from "@/components/ui/Input";

interface LoginFormProps {
  onSubmit: (username: string, password: string) => void;
  isLoading: boolean;
  errorMessage?: string;
}

export function LoginForm({
  onSubmit,
  isLoading,
  errorMessage,
}: LoginFormProps) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [usernameError, setUsernameError] = useState<string | undefined>();
  const [passwordError, setPasswordError] = useState<string | undefined>();

  const handleSubmit = () => {
    const nextUsernameError = username.trim()
      ? undefined
      : "Username wajib diisi";
    const nextPasswordError = password
      ? undefined
      : "Kata sandi wajib diisi";

    setUsernameError(nextUsernameError);
    setPasswordError(nextPasswordError);

    if (nextUsernameError || nextPasswordError) {
      return;
    }

    onSubmit(username.trim(), password);
  };

  return (
    <View className="w-full">
      <Input
        error={usernameError}
        icon={User}
        label="Username"
        onChangeText={(text) => {
          setUsername(text);
          if (usernameError) {
            setUsernameError(undefined);
          }
        }}
        placeholder="Masukkan username"
        value={username}
      />

      <View className="mt-5">
        <Input
          error={passwordError}
          icon={Lock}
          label="Kata Sandi"
          onChangeText={(text) => {
            setPassword(text);
            if (passwordError) {
              setPasswordError(undefined);
            }
          }}
          placeholder="Masukkan kata sandi"
          secureTextEntry
          showPasswordToggle
          value={password}
        />
      </View>

      {errorMessage ? (
        <Text className="mt-4 text-center text-sm font-medium text-[#E74C3C]">
          {errorMessage}
        </Text>
      ) : null}

      <Pressable
        accessibilityRole="button"
        className={`mt-6 h-12 flex-row items-center justify-center rounded-xl bg-[#1A3C6E] ${
          isLoading ? "opacity-70" : "opacity-100"
        }`}
        disabled={isLoading}
        onPress={handleSubmit}
      >
        {isLoading ? (
          <ActivityIndicator color="#FFFFFF" />
        ) : (
          <>
            <Text className="text-base font-bold text-white">Masuk</Text>
            <View className="ml-2.5">
              <LogIn color="#FFFFFF" size={20} strokeWidth={2.5} />
            </View>
          </>
        )}
      </Pressable>

      <Text className="mt-8 text-center text-[14px] text-[#374151]">
        Lupa kata sandi?{" "}
        <Text className="font-medium text-[#1A3C6E]">Hubungi HRD</Text>
      </Text>
    </View>
  );
}
