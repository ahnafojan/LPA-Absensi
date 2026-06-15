import { StyleSheet, type ViewStyle } from "react-native";

export const shadowPresets = {
  avatar: {
    elevation: 5,
    shadowColor: "#000000",
    shadowOffset: { height: 4, width: 0 },
    shadowOpacity: 0.12,
    shadowRadius: 10,
  },
  card: {
    elevation: 4,
    shadowColor: "#000000",
    shadowOffset: { height: 2, width: 0 },
    shadowOpacity: 0.06,
    shadowRadius: 12,
  },
  cardSoft: {
    elevation: 2,
    shadowColor: "#000000",
    shadowOffset: { height: 2, width: 0 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
  },
  editButton: {
    elevation: 6,
    shadowColor: "#000000",
    shadowOffset: { height: 4, width: 0 },
    shadowOpacity: 0.18,
    shadowRadius: 8,
  },
  header: {
    elevation: 2,
    shadowColor: "#000000",
    shadowOffset: { height: 1, width: 0 },
    shadowOpacity: 0.04,
    shadowRadius: 8,
  },
  modalCard: {
    elevation: 18,
    shadowColor: "#000000",
    shadowOffset: { height: 14, width: 0 },
    shadowOpacity: 0.18,
    shadowRadius: 24,
  },
} satisfies Record<string, ViewStyle>;

export const shadows = StyleSheet.create(shadowPresets);
