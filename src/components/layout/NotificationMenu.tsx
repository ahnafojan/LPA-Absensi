import { useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowLeft,
  Bell,
  CalendarDays,
  CheckCheck,
  CircleCheck,
  ClipboardList,
  Clock,
  FileText,
  ShieldCheck,
  UsersRound,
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

import type { AuthRole } from "@/services/authService";
import { useAuthStore } from "@/store/authStore";

type NotificationMenuProps = {
  visible: boolean;
  onClose: () => void;
  onUnreadCountChange?: (count: number) => void;
};

type NotificationFilter = "all" | "unread";

type NotificationTone = "primary" | "success" | "warning" | "danger";

type NotificationItem = {
  id: string;
  title: string;
  description: string;
  time: string;
  unread: boolean;
  icon: LucideIcon;
  tone: NotificationTone;
};

const PRIMARY_COLOR = "#1A3C6E";
const TEXT_COLOR = "#1A1A2E";
const MUTED_COLOR = "#5C667A";
const BORDER_COLOR = "#E5E7EB";
const ACCENT_COLOR = "#F5A623";

function getToneColor(tone: NotificationTone) {
  if (tone === "success") {
    return "#27AE60";
  }

  if (tone === "warning") {
    return "#F5A623";
  }

  if (tone === "danger") {
    return "#E74C3C";
  }

  return PRIMARY_COLOR;
}

function getRoleNotifications(role: AuthRole | null): NotificationItem[] {
  if (role === "hrd") {
    return [
      {
        id: "hrd-izin-1",
        title: "15 izin menunggu validasi",
        description: "Pengajuan terbaru dari Produksi dan Logistik perlu dicek.",
        time: "Baru saja",
        unread: true,
        icon: ClipboardList,
        tone: "warning",
      },
      {
        id: "hrd-attendance-1",
        title: "42 karyawan terlambat",
        description: "Mayoritas keterlambatan tercatat pada shift pagi.",
        time: "08.12",
        unread: true,
        icon: Clock,
        tone: "danger",
      },
      {
        id: "hrd-report-1",
        title: "Laporan harian siap",
        description: "Rekap absensi hari ini sudah dapat ditinjau.",
        time: "07.45",
        unread: false,
        icon: FileText,
        tone: "primary",
      },
      {
        id: "hrd-employee-1",
        title: "Data karyawan diperbarui",
        description: "3 perubahan profil menunggu sinkronisasi backend.",
        time: "Kemarin",
        unread: false,
        icon: UsersRound,
        tone: "success",
      },
    ];
  }

  return [
    {
      id: "employee-schedule-1",
      title: "Shift besok diperbarui",
      description: "Anda masuk shift pagi pukul 07.00 WIB.",
      time: "Baru saja",
      unread: true,
      icon: CalendarDays,
      tone: "primary",
    },
    {
      id: "employee-permit-1",
      title: "Pengajuan izin disetujui",
      description: "Izin sakit tanggal 12 Juni 2026 sudah divalidasi HRD.",
      time: "10.30",
      unread: true,
      icon: CircleCheck,
      tone: "success",
    },
    {
      id: "employee-attendance-1",
      title: "Jangan lupa absen pulang",
      description: "Absensi pulang tersedia setelah jam kerja selesai.",
      time: "Kemarin",
      unread: false,
      icon: Bell,
      tone: "warning",
    },
    {
      id: "employee-system-1",
      title: "Akun berhasil diamankan",
      description: "Login terakhir tercatat dari perangkat aktif Anda.",
      time: "2 hari lalu",
      unread: false,
      icon: ShieldCheck,
      tone: "primary",
    },
  ];
}

function NotificationRow({
  item,
  onPress,
}: {
  item: NotificationItem;
  onPress: (id: string) => void;
}) {
  const Icon = item.icon;
  const toneColor = getToneColor(item.tone);

  return (
    <Pressable
      accessibilityRole="button"
      onPress={() => {
        onPress(item.id);
      }}
      style={[styles.notificationRow, item.unread && styles.unreadRow]}
    >
      <View style={[styles.notificationIcon, { backgroundColor: `${toneColor}18` }]}>
        <Icon color={toneColor} size={22} strokeWidth={2.4} />
      </View>

      <View style={styles.notificationContent}>
        <View style={styles.notificationTitleLine}>
          <Text numberOfLines={2} style={styles.notificationTitle}>
            {item.title}
          </Text>
          {item.unread ? <View style={styles.unreadDot} /> : null}
        </View>
        <Text numberOfLines={2} style={styles.notificationDescription}>
          {item.description}
        </Text>
        <Text style={styles.notificationTime}>{item.time}</Text>
      </View>
    </Pressable>
  );
}

export function NotificationMenu({
  onClose,
  onUnreadCountChange,
  visible,
}: NotificationMenuProps) {
  const { width } = useWindowDimensions();
  const slideProgress = useRef(new Animated.Value(0)).current;
  const role = useAuthStore((state) => state.role);
  const [activeFilter, setActiveFilter] = useState<NotificationFilter>("all");
  const [notifications, setNotifications] = useState<NotificationItem[]>(() =>
    getRoleNotifications(role),
  );

  useEffect(() => {
    setNotifications(getRoleNotifications(role));
    setActiveFilter("all");
  }, [role]);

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

  const closeWithAnimation = () => {
    Animated.timing(slideProgress, {
      duration: 220,
      easing: Easing.in(Easing.cubic),
      toValue: 0,
      useNativeDriver: true,
    }).start(onClose);
  };

  const translateX = slideProgress.interpolate({
    inputRange: [0, 1],
    outputRange: [width, 0],
  });

  const unreadCount = notifications.filter((item) => item.unread).length;

  useEffect(() => {
    onUnreadCountChange?.(unreadCount);
  }, [onUnreadCountChange, unreadCount]);

  const filteredNotifications = useMemo(() => {
    if (activeFilter === "unread") {
      return notifications.filter((item) => item.unread);
    }

    return notifications;
  }, [activeFilter, notifications]);

  const handleMarkAllRead = () => {
    setNotifications((currentNotifications) =>
      currentNotifications.map((item) => ({
        ...item,
        unread: false,
      })),
    );
  };

  const handlePressNotification = (id: string) => {
    setNotifications((currentNotifications) =>
      currentNotifications.map((item) =>
        item.id === id ? { ...item, unread: false } : item,
      ),
    );
  };

  return (
    <Modal
      animationType="none"
      onRequestClose={closeWithAnimation}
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
                  accessibilityLabel="Tutup notifikasi"
                  accessibilityRole="button"
                  onPress={closeWithAnimation}
                  style={styles.headerIconButton}
                >
                  <ArrowLeft color={PRIMARY_COLOR} size={30} strokeWidth={2.4} />
                </Pressable>
                <View>
                  <Text style={styles.headerTitle}>Notifikasi</Text>
                  <Text style={styles.headerSubtitle}>
                    {unreadCount} belum dibaca
                  </Text>
                </View>
              </View>

              <Pressable
                accessibilityLabel="Tandai semua notifikasi sudah dibaca"
                accessibilityRole="button"
                disabled={unreadCount === 0}
                onPress={handleMarkAllRead}
                style={[
                  styles.markAllButton,
                  unreadCount === 0 && styles.disabledButton,
                ]}
              >
                <CheckCheck
                  color={unreadCount === 0 ? "#9CA3AF" : PRIMARY_COLOR}
                  size={20}
                  strokeWidth={2.5}
                />
              </Pressable>
            </View>

            <View style={styles.summaryCard}>
              <View style={styles.summaryIcon}>
                <Bell color={PRIMARY_COLOR} size={24} strokeWidth={2.4} />
              </View>
              <View style={styles.summaryText}>
                <Text style={styles.summaryTitle}>
                  {role === "hrd" ? "Pantau aktivitas HRD" : "Info absensi Anda"}
                </Text>
                <Text style={styles.summaryDescription}>
                  Notifikasi penting ditampilkan paling atas agar cepat ditindaklanjuti.
                </Text>
              </View>
            </View>

            <View style={styles.filterRow}>
              <Pressable
                accessibilityRole="button"
                onPress={() => {
                  setActiveFilter("all");
                }}
                style={[
                  styles.filterButton,
                  activeFilter === "all" && styles.activeFilterButton,
                ]}
              >
                <Text
                  style={[
                    styles.filterText,
                    activeFilter === "all" && styles.activeFilterText,
                  ]}
                >
                  Semua
                </Text>
              </Pressable>
              <Pressable
                accessibilityRole="button"
                onPress={() => {
                  setActiveFilter("unread");
                }}
                style={[
                  styles.filterButton,
                  activeFilter === "unread" && styles.activeFilterButton,
                ]}
              >
                <Text
                  style={[
                    styles.filterText,
                    activeFilter === "unread" && styles.activeFilterText,
                  ]}
                >
                  Belum dibaca
                </Text>
              </Pressable>
            </View>

            <ScrollView
              contentContainerStyle={styles.notificationList}
              showsVerticalScrollIndicator={false}
            >
              {filteredNotifications.length > 0 ? (
                filteredNotifications.map((item) => (
                  <NotificationRow
                    item={item}
                    key={item.id}
                    onPress={handlePressNotification}
                  />
                ))
              ) : (
                <View style={styles.emptyState}>
                  <CheckCheck color="#9CA3AF" size={34} strokeWidth={2.3} />
                  <Text style={styles.emptyTitle}>Semua sudah dibaca</Text>
                  <Text style={styles.emptyDescription}>
                    Notifikasi baru akan muncul di sini.
                  </Text>
                </View>
              )}
            </ScrollView>
          </SafeAreaView>
        </Animated.View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  activeFilterButton: {
    backgroundColor: PRIMARY_COLOR,
  },
  activeFilterText: {
    color: "#FFFFFF",
  },
  animatedPanel: {
    backgroundColor: "#F4F6FA",
    flex: 1,
    width: "100%",
  },
  container: {
    backgroundColor: "#F4F6FA",
    flex: 1,
  },
  disabledButton: {
    opacity: 0.45,
  },
  emptyDescription: {
    color: MUTED_COLOR,
    fontSize: 14,
    fontWeight: "500",
    marginTop: 4,
    textAlign: "center",
  },
  emptyState: {
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    marginTop: 16,
    paddingHorizontal: 24,
    paddingVertical: 32,
  },
  emptyTitle: {
    color: TEXT_COLOR,
    fontSize: 17,
    fontWeight: "800",
    marginTop: 12,
  },
  filterButton: {
    alignItems: "center",
    borderRadius: 12,
    flex: 1,
    height: 44,
    justifyContent: "center",
  },
  filterRow: {
    backgroundColor: "#FFFFFF",
    borderRadius: 14,
    flexDirection: "row",
    marginHorizontal: 20,
    marginTop: 16,
    padding: 4,
  },
  filterText: {
    color: MUTED_COLOR,
    fontSize: 14,
    fontWeight: "800",
  },
  header: {
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    borderBottomColor: BORDER_COLOR,
    borderBottomWidth: StyleSheet.hairlineWidth,
    flexDirection: "row",
    height: 72,
    justifyContent: "space-between",
    paddingHorizontal: 18,
  },
  headerIconButton: {
    alignItems: "center",
    height: 48,
    justifyContent: "center",
    width: 48,
  },
  headerSubtitle: {
    color: MUTED_COLOR,
    fontSize: 13,
    fontWeight: "700",
    marginTop: 2,
  },
  headerTitle: {
    color: PRIMARY_COLOR,
    fontSize: 24,
    fontWeight: "800",
  },
  headerTitleGroup: {
    alignItems: "center",
    flex: 1,
    flexDirection: "row",
  },
  markAllButton: {
    alignItems: "center",
    backgroundColor: "#F4F6FA",
    borderRadius: 14,
    height: 44,
    justifyContent: "center",
    width: 44,
  },
  modalRoot: {
    backgroundColor: "#F4F6FA",
    flex: 1,
  },
  notificationContent: {
    flex: 1,
    marginLeft: 14,
  },
  notificationDescription: {
    color: MUTED_COLOR,
    fontSize: 13,
    fontWeight: "500",
    lineHeight: 19,
    marginTop: 4,
  },
  notificationIcon: {
    alignItems: "center",
    borderRadius: 14,
    height: 48,
    justifyContent: "center",
    width: 48,
  },
  notificationList: {
    paddingBottom: 32,
    paddingHorizontal: 20,
    paddingTop: 16,
  },
  notificationRow: {
    backgroundColor: "#FFFFFF",
    borderColor: BORDER_COLOR,
    borderRadius: 16,
    borderWidth: StyleSheet.hairlineWidth,
    flexDirection: "row",
    marginBottom: 12,
    padding: 14,
  },
  notificationTime: {
    color: "#8A94A6",
    fontSize: 12,
    fontWeight: "800",
    marginTop: 8,
    textTransform: "uppercase",
  },
  notificationTitle: {
    color: TEXT_COLOR,
    flex: 1,
    fontSize: 15,
    fontWeight: "800",
    lineHeight: 20,
  },
  notificationTitleLine: {
    alignItems: "flex-start",
    flexDirection: "row",
  },
  summaryCard: {
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    flexDirection: "row",
    marginHorizontal: 20,
    marginTop: 20,
    padding: 16,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 12,
    elevation: 3,
  },
  summaryDescription: {
    color: MUTED_COLOR,
    fontSize: 13,
    fontWeight: "500",
    lineHeight: 18,
    marginTop: 3,
  },
  summaryIcon: {
    alignItems: "center",
    backgroundColor: "#F4F6FA",
    borderRadius: 16,
    height: 52,
    justifyContent: "center",
    width: 52,
  },
  summaryText: {
    flex: 1,
    marginLeft: 14,
  },
  summaryTitle: {
    color: TEXT_COLOR,
    fontSize: 16,
    fontWeight: "800",
  },
  unreadDot: {
    backgroundColor: ACCENT_COLOR,
    borderRadius: 5,
    height: 10,
    marginLeft: 10,
    marginTop: 5,
    width: 10,
  },
  unreadRow: {
    borderColor: "#D7E3FF",
  },
});
