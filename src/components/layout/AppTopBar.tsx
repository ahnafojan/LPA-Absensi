import { Bell, Menu } from "lucide-react-native";
import { useCallback, useState } from "react";
import { Pressable, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { NotificationMenu } from "@/components/layout/NotificationMenu";
import { ProfileMenu } from "@/components/layout/ProfileMenu";
import { colors } from "@/styles/colors";
import { shadows } from "@/styles/shadows";

type AppTopBarProps = {
  routeName: string;
  titleByRoute: Record<string, string>;
};

function getTitle(routeName: string, titleByRoute: Record<string, string>) {
  return titleByRoute[routeName] ?? routeName;
}

export function AppTopBar({ routeName, titleByRoute }: AppTopBarProps) {
  const [isProfileVisible, setIsProfileVisible] = useState(false);
  const [isNotificationVisible, setIsNotificationVisible] = useState(false);
  const [unreadNotificationCount, setUnreadNotificationCount] = useState(0);
  const hasUnreadNotifications = unreadNotificationCount > 0;
  const handleUnreadCountChange = useCallback((count: number) => {
    setUnreadNotificationCount(count);
  }, []);

  return (
    <>
      <SafeAreaView className="bg-white" edges={["top"]} style={shadows.header}>
        <View className="h-[68px] flex-row items-center justify-between bg-white px-6">
          <View className="flex-row items-center">
            <Pressable
              accessibilityLabel="Buka profil"
              accessibilityRole="button"
              className="h-11 w-11 items-center justify-center"
              onPress={() => {
                setIsProfileVisible(true);
              }}
            >
              <Menu color={colors.primary} size={22} strokeWidth={2.5} />
            </Pressable>
            <Text className="ml-2 text-[22px] font-bold text-[#1A3C6E]">
              {getTitle(routeName, titleByRoute)}
            </Text>
          </View>

          <Pressable
            accessibilityLabel="Buka notifikasi"
            accessibilityRole="button"
            className="relative h-11 w-11 items-center justify-center"
            onPress={() => {
              setIsNotificationVisible(true);
            }}
          >
            <Bell color={colors.primary} size={22} strokeWidth={2.4} />
            {hasUnreadNotifications ? (
              <View
                className="absolute right-2 top-1.5 h-2.5 w-2.5 rounded-full"
                style={{ backgroundColor: colors.danger }}
              />
            ) : null}
          </Pressable>
        </View>
      </SafeAreaView>

      <NotificationMenu
        onClose={() => {
          setIsNotificationVisible(false);
        }}
        onUnreadCountChange={handleUnreadCountChange}
        visible={isNotificationVisible}
      />

      <ProfileMenu
        onClose={() => {
          setIsProfileVisible(false);
        }}
        visible={isProfileVisible}
      />
    </>
  );
}
