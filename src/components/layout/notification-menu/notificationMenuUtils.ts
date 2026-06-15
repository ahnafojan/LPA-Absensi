import { colors } from "@/styles/colors";

import type { NotificationTone } from "./notificationMenu.types";

export function getToneColor(tone: NotificationTone) {
  if (tone === "success") {
    return colors.success;
  }

  if (tone === "warning") {
    return colors.accent;
  }

  if (tone === "danger") {
    return colors.danger;
  }

  return colors.primary;
}
