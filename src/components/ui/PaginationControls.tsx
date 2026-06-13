import { ChevronLeft, ChevronRight } from "lucide-react-native";
import { Pressable, StyleSheet, Text, View } from "react-native";

type PaginationControlsProps = {
  onPageChange: (page: number) => void;
  page: number;
  pageSize: number;
  totalItems: number;
};

export function PaginationControls({
  onPageChange,
  page,
  pageSize,
  totalItems,
}: PaginationControlsProps) {
  const totalPages = Math.max(Math.ceil(totalItems / pageSize), 1);
  const startItem = totalItems === 0 ? 0 : (page - 1) * pageSize + 1;
  const endItem = Math.min(page * pageSize, totalItems);
  const canGoPrev = page > 1;
  const canGoNext = page < totalPages;

  if (totalItems <= pageSize) {
    return null;
  }

  return (
    <View style={styles.container}>
      <Pressable
        accessibilityRole="button"
        disabled={!canGoPrev}
        onPress={() => {
          onPageChange(page - 1);
        }}
        style={[styles.navButton, !canGoPrev && styles.disabledButton]}
      >
        <ChevronLeft
          color={canGoPrev ? "#1A3C6E" : "#9CA3AF"}
          size={22}
          strokeWidth={2.5}
        />
      </Pressable>

      <View style={styles.pageInfo}>
        <Text style={styles.rangeText}>
          {startItem}-{endItem} dari {totalItems}
        </Text>
        <Text style={styles.pageText}>
          Halaman {page} / {totalPages}
        </Text>
      </View>

      <Pressable
        accessibilityRole="button"
        disabled={!canGoNext}
        onPress={() => {
          onPageChange(page + 1);
        }}
        style={[styles.navButton, !canGoNext && styles.disabledButton]}
      >
        <ChevronRight
          color={canGoNext ? "#1A3C6E" : "#9CA3AF"}
          size={22}
          strokeWidth={2.5}
        />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    borderColor: "#E5E7EB",
    borderRadius: 16,
    borderWidth: 1,
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 16,
    padding: 10,
  },
  disabledButton: {
    backgroundColor: "#F4F6FA",
  },
  navButton: {
    alignItems: "center",
    backgroundColor: "#D7E3FF",
    borderRadius: 12,
    height: 42,
    justifyContent: "center",
    width: 42,
  },
  pageInfo: {
    alignItems: "center",
    flex: 1,
  },
  pageText: {
    color: "#8A94A6",
    fontSize: 12,
    fontWeight: "700",
    marginTop: 2,
  },
  rangeText: {
    color: "#1A1A2E",
    fontSize: 14,
    fontWeight: "800",
  },
});
