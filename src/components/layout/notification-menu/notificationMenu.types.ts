import type { LucideIcon } from "lucide-react-native";

export type NotificationMenuProps = {
  visible: boolean;
  onClose: () => void;
  onUnreadCountChange?: (count: number) => void;
};

export type NotificationFilter = "all" | "unread";

export type NotificationTone = "primary" | "success" | "warning" | "danger";

export type NotificationItem = {
  id: string;
  title: string;
  description: string;
  time: string;
  unread: boolean;
  icon: LucideIcon;
  tone: NotificationTone;
};
