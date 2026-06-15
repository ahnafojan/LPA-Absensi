import { Pressable, Text, View } from "react-native";

import { notificationMenuStyles as styles } from "./notificationMenu.styles";
import type { NotificationItem } from "./notificationMenu.types";
import { getToneColor } from "./notificationMenuUtils";

type NotificationRowProps = {
  item: NotificationItem;
  onPress: (id: string) => void;
};

export function NotificationRow({ item, onPress }: NotificationRowProps) {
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
      <View
        style={[
          styles.notificationIcon,
          { backgroundColor: `${toneColor}18` },
        ]}
      >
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
