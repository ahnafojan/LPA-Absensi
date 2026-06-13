import { X } from "lucide-react-native";
import {
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";

export type FilterOption = {
  active: boolean;
  label: string;
  onPress: () => void;
};

export type FilterSection = {
  options: FilterOption[];
  title: string;
};

type FilterSheetProps = {
  description?: string;
  onApply: () => void;
  onClose: () => void;
  onReset: () => void;
  sections: FilterSection[];
  title: string;
  visible: boolean;
};

export function FilterSheet({
  description,
  onApply,
  onClose,
  onReset,
  sections,
  title,
  visible,
}: FilterSheetProps) {
  return (
    <Modal
      animationType="slide"
      onRequestClose={onClose}
      transparent
      visible={visible}
    >
      <View style={styles.backdrop}>
        <View style={styles.sheet}>
          <View style={styles.header}>
            <View style={styles.titleWrap}>
              <Text style={styles.title}>{title}</Text>
              {description ? (
                <Text style={styles.description}>{description}</Text>
              ) : null}
            </View>

            <Pressable
              accessibilityLabel="Tutup filter"
              accessibilityRole="button"
              onPress={onClose}
              style={styles.closeButton}
            >
              <X color="#1A3C6E" size={22} strokeWidth={2.5} />
            </Pressable>
          </View>

          <ScrollView
            contentContainerStyle={styles.content}
            showsVerticalScrollIndicator={false}
          >
            {sections.map((section) => (
              <View key={section.title} style={styles.section}>
                <Text style={styles.sectionTitle}>{section.title}</Text>
                <View style={styles.optionWrap}>
                  {section.options.map((option) => (
                    <Pressable
                      accessibilityRole="button"
                      key={option.label}
                      onPress={option.onPress}
                      style={[
                        styles.option,
                        option.active && styles.activeOption,
                      ]}
                    >
                      <Text
                        style={[
                          styles.optionText,
                          option.active && styles.activeOptionText,
                        ]}
                      >
                        {option.label}
                      </Text>
                    </Pressable>
                  ))}
                </View>
              </View>
            ))}
          </ScrollView>

          <View style={styles.actions}>
            <Pressable
              accessibilityRole="button"
              onPress={onReset}
              style={styles.resetButton}
            >
              <Text style={styles.resetText}>Reset</Text>
            </Pressable>
            <Pressable
              accessibilityRole="button"
              onPress={onApply}
              style={styles.applyButton}
            >
              <Text style={styles.applyText}>Terapkan</Text>
            </Pressable>
          </View>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  actions: {
    flexDirection: "row",
    gap: 12,
    paddingHorizontal: 20,
    paddingTop: 12,
  },
  activeOption: {
    backgroundColor: "#1A3C6E",
    borderColor: "#1A3C6E",
  },
  activeOptionText: {
    color: "#FFFFFF",
  },
  applyButton: {
    alignItems: "center",
    backgroundColor: "#1A3C6E",
    borderRadius: 12,
    flex: 1,
    height: 52,
    justifyContent: "center",
  },
  applyText: {
    color: "#FFFFFF",
    fontSize: 15,
    fontWeight: "800",
  },
  backdrop: {
    backgroundColor: "rgba(26, 26, 46, 0.28)",
    flex: 1,
    justifyContent: "flex-end",
  },
  closeButton: {
    alignItems: "center",
    backgroundColor: "#F4F6FA",
    borderRadius: 999,
    height: 44,
    justifyContent: "center",
    width: 44,
  },
  content: {
    paddingHorizontal: 20,
    paddingTop: 8,
  },
  description: {
    color: "#5C667A",
    fontSize: 14,
    fontWeight: "500",
    lineHeight: 20,
    marginTop: 3,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    padding: 20,
    paddingBottom: 8,
  },
  option: {
    backgroundColor: "#FFFFFF",
    borderColor: "#E5E7EB",
    borderRadius: 999,
    borderWidth: 1,
    marginBottom: 10,
    marginRight: 10,
    paddingHorizontal: 15,
    paddingVertical: 11,
  },
  optionText: {
    color: "#5C667A",
    fontSize: 13,
    fontWeight: "800",
  },
  optionWrap: {
    flexDirection: "row",
    flexWrap: "wrap",
  },
  resetButton: {
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    borderColor: "#E5E7EB",
    borderRadius: 12,
    borderWidth: 1,
    flex: 1,
    height: 52,
    justifyContent: "center",
  },
  resetText: {
    color: "#1A1A2E",
    fontSize: 15,
    fontWeight: "800",
  },
  section: {
    marginTop: 16,
  },
  sectionTitle: {
    color: "#1A1A2E",
    fontSize: 15,
    fontWeight: "800",
    marginBottom: 10,
  },
  sheet: {
    backgroundColor: "#F4F6FA",
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    maxHeight: "82%",
    paddingBottom: 24,
  },
  title: {
    color: "#1A3C6E",
    fontSize: 22,
    fontWeight: "800",
  },
  titleWrap: {
    flex: 1,
    paddingRight: 16,
  },
});
