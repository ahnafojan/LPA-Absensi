import { SlidersHorizontal } from "lucide-react-native";
import { Pressable, StyleSheet, Text, View } from "react-native";

type FilterButtonProps = {
  activeCount?: number;
  label?: string;
  onPress: () => void;
};

export function FilterButton({
  activeCount = 0,
  label = "Filter",
  onPress,
}: FilterButtonProps) {
  const hasActiveFilter = activeCount > 0;

  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      style={[styles.button, hasActiveFilter && styles.activeButton]}
    >
      <SlidersHorizontal
        color={hasActiveFilter ? "#FFFFFF" : "#1A3C6E"}
        size={18}
        strokeWidth={2.5}
      />
      <Text style={[styles.label, hasActiveFilter && styles.activeLabel]}>
        {label}
      </Text>
      {hasActiveFilter ? (
        <View style={styles.badge}>
          <Text style={styles.badgeText}>{activeCount}</Text>
        </View>
      ) : null}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  activeButton: {
    backgroundColor: "#1A3C6E",
    borderColor: "#1A3C6E",
  },
  activeLabel: {
    color: "#FFFFFF",
  },
  badge: {
    alignItems: "center",
    backgroundColor: "#F5A623",
    borderRadius: 999,
    height: 20,
    justifyContent: "center",
    minWidth: 20,
    paddingHorizontal: 6,
  },
  badgeText: {
    color: "#3F3320",
    fontSize: 11,
    fontWeight: "800",
  },
  button: {
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    borderColor: "#E5E7EB",
    borderRadius: 999,
    borderWidth: 1,
    flexDirection: "row",
    minHeight: 42,
    paddingHorizontal: 14,
  },
  label: {
    color: "#1A3C6E",
    fontSize: 13,
    fontWeight: "800",
    marginHorizontal: 8,
  },
});
