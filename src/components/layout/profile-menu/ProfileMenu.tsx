import { router } from "expo-router";
import { LogOut } from "lucide-react-native";
import { useCallback, useEffect, useRef, useState } from "react";
import {
  Animated,
  Easing,
  Modal,
  Pressable,
  ScrollView,
  Text,
  useWindowDimensions,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { NotificationMenu } from "@/components/layout/NotificationMenu";
import { useAuthStore } from "@/store/authStore";
import { colors } from "@/styles/colors";

import { LogoutConfirmDialog } from "./LogoutConfirmDialog";
import { ProfileDetails } from "./ProfileDetails";
import { ProfileHeader } from "./ProfileHeader";
import { ProfileHero } from "./ProfileHero";
import { profileMenuStyles as styles } from "./profileMenu.styles";

type ProfileMenuProps = {
  visible: boolean;
  onClose: () => void;
};

export function ProfileMenu({ onClose, visible }: ProfileMenuProps) {
  const { width } = useWindowDimensions();
  const slideProgress = useRef(new Animated.Value(0)).current;
  const [isNotificationVisible, setIsNotificationVisible] = useState(false);
  const [isLogoutConfirmVisible, setIsLogoutConfirmVisible] = useState(false);
  const [isLoggingOut, setIsLoggingOut] = useState(false);
  const [unreadNotificationCount, setUnreadNotificationCount] = useState(0);
  const role = useAuthStore((state) => state.role);
  const user = useAuthStore((state) => state.user);
  const logout = useAuthStore((state) => state.logout);

  const displayName = user?.name ?? user?.username ?? "Profil";
  const roleLabel = role === "hrd" ? "HRD" : "Karyawan";
  const hasUnreadNotifications = unreadNotificationCount > 0;
  const translateX = slideProgress.interpolate({
    inputRange: [0, 1],
    outputRange: [-width, 0],
  });

  const closeWithAnimation = useCallback(
    (afterClose?: () => void) => {
      Animated.timing(slideProgress, {
        duration: 220,
        easing: Easing.in(Easing.cubic),
        toValue: 0,
        useNativeDriver: true,
      }).start(() => {
        onClose();
        afterClose?.();
      });
    },
    [onClose, slideProgress],
  );

  const handleConfirmLogout = async () => {
    if (isLoggingOut) {
      return;
    }

    setIsLoggingOut(true);

    try {
      await logout();
      setIsLogoutConfirmVisible(false);
      onClose();
      router.replace("/login");
    } catch {
      setIsLoggingOut(false);
    }
  };

  const handleCancelLogout = () => {
    if (isLoggingOut) {
      return;
    }

    setIsLogoutConfirmVisible(false);
  };

  useEffect(() => {
    if (!visible) {
      return;
    }

    slideProgress.setValue(0);
    Animated.timing(slideProgress, {
      duration: 280,
      easing: Easing.out(Easing.cubic),
      toValue: 1,
      useNativeDriver: true,
    }).start();
  }, [slideProgress, visible]);

  return (
    <>
      <Modal
        animationType="none"
        onRequestClose={() => {
          if (isLoggingOut) {
            return;
          }

          if (isLogoutConfirmVisible) {
            handleCancelLogout();
            return;
          }

          closeWithAnimation();
        }}
        transparent
        visible={visible}
      >
        <View style={styles.modalRoot}>
          <Animated.View
            style={[styles.animatedPanel, { transform: [{ translateX }] }]}
          >
            <SafeAreaView edges={["top"]} style={styles.container}>
              <ProfileHeader
                hasUnreadNotifications={hasUnreadNotifications}
                onClose={() => {
                  closeWithAnimation();
                }}
                onOpenNotifications={() => {
                  setIsNotificationVisible(true);
                }}
              />

              <ScrollView
                contentContainerStyle={styles.content}
                showsVerticalScrollIndicator={false}
                style={styles.scroll}
              >
                <ProfileHero
                  displayName={displayName}
                  metaText={`NIK ${user?.nik ?? "-"} - ${roleLabel}`}
                  name={user?.name}
                  username={user?.username}
                />
                <ProfileDetails user={user} />

                <Pressable
                  accessibilityRole="button"
                  onPress={() => {
                    setIsLogoutConfirmVisible(true);
                  }}
                  style={styles.logoutButton}
                >
                  <LogOut color={colors.danger} size={24} strokeWidth={2.4} />
                  <Text style={styles.logoutText}>Logout</Text>
                </Pressable>
              </ScrollView>
            </SafeAreaView>
          </Animated.View>

          {isLogoutConfirmVisible ? (
            <LogoutConfirmDialog
              isLoading={isLoggingOut}
              onCancel={handleCancelLogout}
              onConfirm={handleConfirmLogout}
            />
          ) : null}
        </View>
      </Modal>

      <NotificationMenu
        onClose={() => {
          setIsNotificationVisible(false);
        }}
        onUnreadCountChange={setUnreadNotificationCount}
        visible={isNotificationVisible}
      />
    </>
  );
}
