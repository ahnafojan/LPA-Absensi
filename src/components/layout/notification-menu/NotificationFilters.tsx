import { Pressable, Text, View } from "react-native";

import { notificationMenuStyles as styles } from "./notificationMenu.styles";
import type { NotificationFilter } from "./notificationMenu.types";

type NotificationFiltersProps = {
  activeFilter: NotificationFilter;
  onChange: (filter: NotificationFilter) => void;
};

const FILTERS: Array<{ label: string; value: NotificationFilter }> = [
  { label: "Semua", value: "all" },
  { label: "Belum dibaca", value: "unread" },
];

export function NotificationFilters({
  activeFilter,
  onChange,
}: NotificationFiltersProps) {
  return (
    <View style={styles.filterRow}>
      {FILTERS.map((filter) => {
        const isActive = activeFilter === filter.value;

        return (
          <Pressable
            accessibilityRole="button"
            key={filter.value}
            onPress={() => {
              onChange(filter.value);
            }}
            style={[styles.filterButton, isActive && styles.activeFilterButton]}
          >
            <Text style={[styles.filterText, isActive && styles.activeFilterText]}>
              {filter.label}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}
