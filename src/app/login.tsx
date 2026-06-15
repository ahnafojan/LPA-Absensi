import { useState } from "react";
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Text,
  View,
} from "react-native";
import { router, type Href } from "expo-router";
import { RefreshCw } from "lucide-react-native";

import { LoginForm } from "@/components/login/LoginForm";
import { getCurrentUserService, loginService } from "@/services/authService";
import { useAuthStore } from "@/store/authStore";
import { shadows } from "@/styles/shadows";

export default function LoginScreen() {
  const clearAuth = useAuthStore((state) => state.clearAuth);
  const setAuth = useAuthStore((state) => state.setAuth);
  const updateCurrentUser = useAuthStore((state) => state.updateCurrentUser);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | undefined>();

  const handleSubmit = async (username: string, password: string) => {
    setIsLoading(true);
    setErrorMessage(undefined);

    try {
      const response = await loginService(username, password);
      await setAuth(response);
      const currentUser = await getCurrentUserService();
      await updateCurrentUser(currentUser);
      const nextRole = currentUser.role ?? response.role;

      if (nextRole === "karyawan") {
        router.replace("/(karyawan)/beranda" as Href);
        return;
      }

      router.replace("/(hrd)/dashboard" as Href);
    } catch (error) {
      await clearAuth();
      setErrorMessage(
        error instanceof Error ? error.message : "Terjadi kesalahan saat login",
      );
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <View className="flex-1 bg-[#F4F6FA]">
      <View className="absolute inset-0">
        <View className="flex-[0.55] bg-[#1A3C6E]" />
        <View className="flex-[0.45] bg-[#F4F6FA]" />
      </View>

      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : undefined}
        className="flex-1"
      >
        <ScrollView
          bounces={false}
          className="flex-1"
          contentContainerClassName="grow pb-10"
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <View className="items-center px-5 pt-20">
            <View className="h-20 w-20 items-center justify-center rounded-full bg-white">
              <RefreshCw color="#1A3C6E" size={20} strokeWidth={2.5} />
            </View>

            <Text className="mt-6 text-[24px] font-bold text-white">
              Absensi LPA
            </Text>
            <Text className="mt-2 text-[14px] font-medium text-white opacity-80">
              PT Lucky Print Abadi
            </Text>
          </View>

          <View
            className="mx-5 mt-12 rounded-[20px] bg-white p-6"
            style={shadows.card}
          >
            <LoginForm
              errorMessage={errorMessage}
              isLoading={isLoading}
              onSubmit={handleSubmit}
            />
          </View>

          <Text className="mt-16 text-center text-[11px] font-bold uppercase tracking-[2px] text-[#9CA3AF]">
            V2.4.0 — INFRASTRUKTUR DIGITAL
          </Text>
        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  );
}
