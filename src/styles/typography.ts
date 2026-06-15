import type { TextStyle } from "react-native";

export const typography = {
  body: {
    fontSize: 14,
    fontWeight: "500",
  },
  label: {
    fontSize: 13,
    fontWeight: "800",
    textTransform: "uppercase",
  },
  screenTitle: {
    fontSize: 24,
    fontWeight: "800",
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: "800",
  },
} satisfies Record<string, TextStyle>;
