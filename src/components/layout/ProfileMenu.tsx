import { router } from "expo-router";
import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import {
  ArrowLeft,
  Bell,
  Briefcase,
  Building2,
  Eye,
  Lock,
  LogOut,
  Pencil,
  User,
  type LucideIcon,
} from "lucide-react-native";
import {
  Animated,
  Easing,
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { NotificationMenu } from "@/components/layout/NotificationMenu";
import { useAuthStore } from "@/store/authStore";

type ProfileMenuProps = {
  visible: boolean;
  onClose: () => void;
};

type ProfileFieldProps = {
  icon: LucideIcon;
  label: string;
  trailing?: ReactNode;
  value: string;
};

const PRIMARY_COLOR = "#1A3C6E";
const DANGER_COLOR = "#E74C3C";
const TEXT_COLOR = "#1A1A2E";
const MUTED_COLOR = "#5C667A";
const ICON_COLOR = "#6B7280";

function maskPassword(password?: string) {
  if (!password) {
    return "Belum tersedia";
  }

  return "*".repeat(Math.max(password.length, 8));
}

function getInitials(name?: string, username?: string) {
  const source = name?.trim() || username?.trim() || "User";

  return source
    .split(" ")
    .filter(Boolean)
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

function ProfileField({
  icon: Icon,
  label,
  trailing,
  value,
}: ProfileFieldProps) {
  return (
    <View style={styles.fieldGroup}>
      <Text style={styles.fieldLabel}>{label}</Text>
      <View style={styles.fieldBox}>
        <Icon color={ICON_COLOR} size={22} strokeWidth={2.3} />
        <Text numberOfLines={1} style={styles.fieldValue}>
          {value}
        </Text>
        {trailing ? <View style={styles.trailingIcon}>{trailing}</View> : null}
      </View>
    </View>
  );
}

export function ProfileMenu({ onClose, visible }: ProfileMenuProps) {
  const { width } = useWindowDimensions();
  const slideProgress = useRef(new Animated.Value(0)).current;
  const [isNotificationVisible, setIsNotificationVisible] = useState(false);
  const [isLogoutConfirmVisible, setIsLogoutConfirmVisible] = useState(false);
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

  const handleUnreadCountChange = useCallback((count: number) => {
    setUnreadNotificationCount(count);
  }, []);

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

  const closeWithAnimation = (afterClose?: () => void) => {
    Animated.timing(slideProgress, {
      duration: 220,
      easing: Easing.in(Easing.cubic),
      toValue: 0,
      useNativeDriver: true,
    }).start(() => {
      onClose();
      afterClose?.();
    });
  };

  const handleLogout = () => {
    setIsLogoutConfirmVisible(true);
  };

  const handleCancelLogout = () => {
    setIsLogoutConfirmVisible(false);
  };

  const handleConfirmLogout = () => {
    setIsLogoutConfirmVisible(false);
    closeWithAnimation(() => {
      logout();
      router.replace("/login");
    });
  };

  return (
    <>
      <Modal
        animationType="none"
        onRequestClose={() => {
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
              <View style={styles.header}>
                <View style={styles.headerTitleGroup}>
                  <Pressable
                    accessibilityLabel="Tutup profil"
                    accessibilityRole="button"
                    onPress={() => {
                      closeWithAnimation();
                    }}
                    style={styles.headerIconButton}
                  >
                    <ArrowLeft
                      color={PRIMARY_COLOR}
                      size={30}
                      strokeWidth={2.4}
                    />
                  </Pressable>
                  <Text numberOfLines={1} style={styles.headerTitle}>
                    Profil Saya
                  </Text>
                </View>

                <Pressable
                  accessibilityLabel="Buka notifikasi"
                  accessibilityRole="button"
                  onPress={() => {
                    setIsNotificationVisible(true);
                  }}
                  style={styles.headerIconButton}
                >
                  <Bell color={PRIMARY_COLOR} size={25} strokeWidth={2.4} />
                  {hasUnreadNotifications ? (
                    <View style={styles.notificationDot} />
                  ) : null}
                </Pressable>
              </View>

              <ScrollView
                contentContainerStyle={styles.content}
                showsVerticalScrollIndicator={false}
                style={styles.scroll}
              >
                <View style={styles.profileHero}>
                  <View style={styles.avatarArea}>
                    <View style={styles.avatarFrame}>
                      <Text style={styles.avatarText}>
                        {getInitials(user?.name, user?.username)}
                      </Text>
                    </View>
                    <Pressable
                      accessibilityLabel="Ubah foto profil"
                      accessibilityRole="button"
                      style={styles.editPhotoButton}
                    >
                      <Pencil color="#FFFFFF" size={23} strokeWidth={2.6} />
                    </Pressable>
                  </View>

                  <Text numberOfLines={1} style={styles.nameText}>
                    {displayName}
                  </Text>
                  <Text numberOfLines={1} style={styles.metaText}>
                    NIK {user?.nik ?? "-"} - {roleLabel}
                  </Text>
                </View>

                <View style={styles.card}>
                  <ProfileField
                    icon={User}
                    label="Username"
                    value={user?.username ?? "-"}
                  />
                  <ProfileField
                    icon={Lock}
                    label="Kata Sandi"
                    trailing={
                      <Eye color={ICON_COLOR} size={22} strokeWidth={2.3} />
                    }
                    value={maskPassword(user?.password)}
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
                  <ProfileField
                    icon={User}
                    label="NIK"
                    value={user?.nik ?? "-"}
                  />
                </View>

                <Pressable
                  accessibilityRole="button"
                  onPress={handleLogout}
                  style={styles.logoutButton}
                >
                  <LogOut color={DANGER_COLOR} size={24} strokeWidth={2.4} />
                  <Text style={styles.logoutText}>Logout</Text>
                </Pressable>
              </ScrollView>
            </SafeAreaView>
          </Animated.View>

          {isLogoutConfirmVisible ? (
            <View style={styles.confirmOverlay}>
              <View style={styles.confirmCard}>
                <View style={styles.confirmIconWrap}>
                  <LogOut color={DANGER_COLOR} size={28} strokeWidth={2.5} />
                </View>
                <Text style={styles.confirmTitle}>Keluar dari akun?</Text>
                <Text style={styles.confirmMessage}>
                  Sesi Anda akan diakhiri dan aplikasi kembali ke halaman login.
                </Text>

                <View style={styles.confirmActions}>
                  <Pressable
                    accessibilityRole="button"
                    onPress={handleCancelLogout}
                    style={styles.cancelButton}
                  >
                    <Text style={styles.cancelButtonText}>Tidak</Text>
                  </Pressable>
                  <Pressable
                    accessibilityRole="button"
                    onPress={handleConfirmLogout}
                    style={styles.confirmButton}
                  >
                    <Text style={styles.confirmButtonText}>Iya, Logout</Text>
                  </Pressable>
                </View>
              </View>
            </View>
          ) : null}
        </View>
      </Modal>

      <NotificationMenu
        onClose={() => {
          setIsNotificationVisible(false);
        }}
        onUnreadCountChange={handleUnreadCountChange}
        visible={isNotificationVisible}
      />
    </>
  );
}

const styles = StyleSheet.create({
  animatedPanel: {
    backgroundColor: "#F4F6FA",
    flex: 1,
    width: "100%",
  },
  avatarArea: {
    alignItems: "center",
    height: 172,
    justifyContent: "center",
    width: 172,
  },
  avatarFrame: {
    alignItems: "center",
    backgroundColor: "#D7E3FF",
    borderColor: "#FFFFFF",
    borderRadius: 22,
    borderWidth: 6,
    height: 156,
    justifyContent: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.12,
    shadowRadius: 10,
    width: 156,
    elevation: 5,
  },
  avatarText: {
    color: PRIMARY_COLOR,
    fontSize: 42,
    fontWeight: "800",
  },
  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 20,
    marginTop: 32,
    paddingHorizontal: 20,
    paddingVertical: 6,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 12,
    elevation: 3,
  },
  cancelButton: {
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    borderColor: "#E5E7EB",
    borderRadius: 12,
    borderWidth: 1,
    flex: 1,
    height: 50,
    justifyContent: "center",
  },
  cancelButtonText: {
    color: TEXT_COLOR,
    fontSize: 15,
    fontWeight: "800",
  },
  confirmActions: {
    flexDirection: "row",
    gap: 12,
    marginTop: 24,
    width: "100%",
  },
  confirmButton: {
    alignItems: "center",
    backgroundColor: DANGER_COLOR,
    borderRadius: 12,
    flex: 1,
    height: 50,
    justifyContent: "center",
  },
  confirmButtonText: {
    color: "#FFFFFF",
    fontSize: 15,
    fontWeight: "800",
  },
  confirmCard: {
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    borderRadius: 22,
    marginHorizontal: 24,
    padding: 22,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 14 },
    shadowOpacity: 0.18,
    shadowRadius: 24,
    elevation: 18,
  },
  confirmIconWrap: {
    alignItems: "center",
    backgroundColor: "#FFDAD6",
    borderRadius: 22,
    height: 64,
    justifyContent: "center",
    width: 64,
  },
  confirmMessage: {
    color: MUTED_COLOR,
    fontSize: 14,
    fontWeight: "500",
    lineHeight: 20,
    marginTop: 8,
    textAlign: "center",
  },
  confirmOverlay: {
    alignItems: "center",
    backgroundColor: "rgba(26, 26, 46, 0.32)",
    bottom: 0,
    justifyContent: "center",
    left: 0,
    paddingHorizontal: 20,
    position: "absolute",
    right: 0,
    top: 0,
    zIndex: 20,
  },
  confirmTitle: {
    color: TEXT_COLOR,
    fontSize: 20,
    fontWeight: "800",
    marginTop: 16,
    textAlign: "center",
  },
  container: {
    backgroundColor: "#F4F6FA",
    flex: 1,
  },
  content: {
    paddingBottom: 40,
    paddingHorizontal: 20,
    paddingTop: 28,
  },
  editPhotoButton: {
    alignItems: "center",
    backgroundColor: PRIMARY_COLOR,
    borderColor: "#FFFFFF",
    borderRadius: 17,
    borderWidth: 4,
    bottom: 6,
    height: 54,
    justifyContent: "center",
    position: "absolute",
    right: 6,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.18,
    shadowRadius: 8,
    width: 54,
    elevation: 6,
  },
  fieldBox: {
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    borderColor: "#E5E7EB",
    borderRadius: 12,
    borderWidth: 1,
    flexDirection: "row",
    height: 58,
    marginTop: 8,
    paddingHorizontal: 16,
  },
  fieldGroup: {
    marginVertical: 12,
  },
  fieldLabel: {
    color: MUTED_COLOR,
    fontSize: 13,
    fontWeight: "800",
    textTransform: "uppercase",
  },
  fieldValue: {
    color: TEXT_COLOR,
    flex: 1,
    fontSize: 16,
    fontWeight: "600",
    marginLeft: 16,
  },
  modalRoot: {
    backgroundColor: "#F4F6FA",
    flex: 1,
  },
  header: {
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    borderBottomColor: "#E5E7EB",
    borderBottomWidth: StyleSheet.hairlineWidth,
    flexDirection: "row",
    height: 68,
    justifyContent: "space-between",
    paddingHorizontal: 18,
  },
  headerIconButton: {
    alignItems: "center",
    height: 48,
    justifyContent: "center",
    width: 48,
  },
  headerTitle: {
    color: PRIMARY_COLOR,
    fontSize: 24,
    fontWeight: "800",
    marginLeft: 12,
  },
  headerTitleGroup: {
    alignItems: "center",
    flex: 1,
    flexDirection: "row",
  },
  logoutButton: {
    alignItems: "center",
    backgroundColor: "#FFDAD6",
    borderRadius: 12,
    flexDirection: "row",
    height: 56,
    justifyContent: "center",
    marginTop: 28,
  },
  logoutText: {
    color: "#BA1A1A",
    fontSize: 18,
    fontWeight: "700",
    marginLeft: 12,
  },
  metaText: {
    color: MUTED_COLOR,
    fontSize: 15,
    fontWeight: "700",
    marginTop: 4,
  },
  nameText: {
    color: TEXT_COLOR,
    fontSize: 25,
    fontWeight: "800",
    marginTop: 16,
    maxWidth: "100%",
  },
  notificationDot: {
    backgroundColor: DANGER_COLOR,
    borderRadius: 5,
    height: 10,
    position: "absolute",
    right: 11,
    top: 10,
    width: 10,
  },
  profileHero: {
    alignItems: "center",
  },
  scroll: {
    flex: 1,
  },
  trailingIcon: {
    marginLeft: 12,
  },
});
