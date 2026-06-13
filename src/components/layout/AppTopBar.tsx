import { useCallback, useState } from "react";
import { Bell, Menu } from "lucide-react-native";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { NotificationMenu } from "@/components/layout/NotificationMenu";
import { ProfileMenu } from "@/components/layout/ProfileMenu";

type AppTopBarProps = {
  routeName: string;
  titleByRoute: Record<string, string>;
};

const PRIMARY_COLOR = "#1A3C6E";
const DANGER_COLOR = "#E74C3C";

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
      <SafeAreaView
        className="bg-white"
        edges={["top"]}
        style={styles.headerShadow}
      >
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
              <Menu color={PRIMARY_COLOR} size={24} strokeWidth={2.5} />
            </Pressable>
            <Text className="ml-2 text-[24px] font-bold text-[#1A3C6E]">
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
            <Bell color={PRIMARY_COLOR} size={24} strokeWidth={2.4} />
            {hasUnreadNotifications ? (
              <View
                className="absolute right-2 top-1.5 h-2.5 w-2.5 rounded-full"
                style={{ backgroundColor: DANGER_COLOR }}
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

const styles = StyleSheet.create({
  headerShadow: {
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.04,
    shadowRadius: 8,
    elevation: 2,
  },
});
