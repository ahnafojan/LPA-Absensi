import { RefreshControl, ScrollView, type ScrollViewProps } from "react-native";

type RefreshableScrollViewProps = ScrollViewProps & {
  isRefreshing: boolean;
  onRefresh: () => void;
  refreshColors?: string[];
  refreshTintColor?: string;
};

export function RefreshableScrollView({
  isRefreshing,
  onRefresh,
  refreshColors = ["#1A3C6E"],
  refreshTintColor = "#1A3C6E",
  ...scrollViewProps
}: RefreshableScrollViewProps) {
  return (
    <ScrollView
      {...scrollViewProps}
      refreshControl={
        <RefreshControl
          colors={refreshColors}
          onRefresh={onRefresh}
          progressBackgroundColor="#FFFFFF"
          refreshing={isRefreshing}
          tintColor={refreshTintColor}
        />
      }
    />
  );
}
