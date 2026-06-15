import { useEffect, useMemo, useRef, useState } from "react";
import {
  Animated,
  Easing,
  Modal,
  ScrollView,
  useWindowDimensions,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { useAuthStore } from "@/store/authStore";

import { EmptyNotifications } from "./EmptyNotifications";
import { NotificationFilters } from "./NotificationFilters";
import { NotificationHeader } from "./NotificationHeader";
import { NotificationRow } from "./NotificationRow";
import { NotificationSummary } from "./NotificationSummary";
import { getRoleNotifications } from "./notificationMenuData";
import { notificationMenuStyles as styles } from "./notificationMenu.styles";
import type {
  NotificationFilter,
  NotificationItem,
  NotificationMenuProps,
} from "./notificationMenu.types";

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
            <NotificationHeader
              onClose={closeWithAnimation}
              onMarkAllRead={handleMarkAllRead}
              unreadCount={unreadCount}
            />
            <NotificationSummary role={role} />
            <NotificationFilters
              activeFilter={activeFilter}
              onChange={setActiveFilter}
            />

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
                <EmptyNotifications />
              )}
            </ScrollView>
          </SafeAreaView>
        </Animated.View>
      </View>
    </Modal>
  );
}
