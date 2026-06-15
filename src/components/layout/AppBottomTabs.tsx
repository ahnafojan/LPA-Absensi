import { useEffect, useMemo, useRef } from "react";
import { Tabs } from "expo-router";
import type { LucideIcon } from "lucide-react-native";
import {
  Animated,
  Easing,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";

import { AppTopBar } from "@/components/layout/AppTopBar";

const PRIMARY_COLOR = "#1A3C6E";
const INACTIVE_COLOR = "#9CA3AF";
const TAB_BAR_BACKGROUND = "#FFFFFF";
const PAGE_BACKGROUND = "#F4F6FA";
const ICON_STROKE_WIDTH = 2.4;
const DEFAULT_TAB_ICON_SIZE = 25;

export type AppTabItem = {
  name: string;
  title: string;
  icon: LucideIcon;
};

export type AppHiddenScreen = {
  name: string;
  title: string;
};

type AppBottomTabsProps = {
  hiddenScreens?: AppHiddenScreen[];
  tabs: AppTabItem[];
};

type TabBarRoute = {
  key: string;
  name: string;
};

type TabBarDescriptor = {
  options: {
    title?: string;
    tabBarAccessibilityLabel?: string;
    tabBarButtonTestID?: string;
    tabBarLabel?: unknown;
  };
};

type TabBarNavigation = {
  emit: (event: {
    canPreventDefault: true;
    target: string;
    type: "tabPress";
  }) => { defaultPrevented: boolean };
  navigate: (name: string) => void;
};

type FloatingTabBarProps = {
  descriptors: Record<string, TabBarDescriptor>;
  insets: {
    bottom: number;
  };
  navigation: TabBarNavigation;
  state: {
    index: number;
    routes: TabBarRoute[];
  };
  tabs: AppTabItem[];
};

type TabButtonProps = {
  descriptor: TabBarDescriptor;
  focused: boolean;
  onPress: () => void;
  tab: AppTabItem;
};

function getTitleByRoute(screens: Array<AppHiddenScreen | AppTabItem>) {
  return screens.reduce<Record<string, string>>((titles, screen) => {
    titles[screen.name] = screen.title;
    return titles;
  }, {});
}

function AppTabButton({ descriptor, focused, onPress, tab }: TabButtonProps) {
  const Icon = tab.icon;
  const activeProgress = useRef(new Animated.Value(focused ? 1 : 0)).current;
  const iconSize = DEFAULT_TAB_ICON_SIZE;
  const tabBarLabel = descriptor.options.tabBarLabel;
  const label =
    typeof tabBarLabel === "string"
      ? tabBarLabel
      : descriptor.options.title ?? tab.title;

  useEffect(() => {
    Animated.timing(activeProgress, {
      duration: focused ? 220 : 130,
      easing: focused ? Easing.out(Easing.back(1.3)) : Easing.out(Easing.quad),
      toValue: focused ? 1 : 0,
      useNativeDriver: true,
    }).start();
  }, [activeProgress, focused]);

  const bubbleScale = activeProgress.interpolate({
    inputRange: [0, 1],
    outputRange: [0.72, 1],
  });
  const bubbleTranslateY = activeProgress.interpolate({
    inputRange: [0, 1],
    outputRange: [5, 0],
  });
  const inlineIconOpacity = activeProgress.interpolate({
    inputRange: [0, 1],
    outputRange: [1, 0],
  });

  return (
    <Pressable
      accessibilityLabel={descriptor.options.tabBarAccessibilityLabel}
      accessibilityRole="button"
      accessibilityState={focused ? { selected: true } : {}}
      onPress={onPress}
      style={styles.tabButton}
      testID={descriptor.options.tabBarButtonTestID}
    >
      <Animated.View
        pointerEvents="none"
        style={[
          styles.activeNotch,
          {
            opacity: activeProgress,
            transform: [
              { translateY: bubbleTranslateY },
              { scale: bubbleScale },
            ],
          },
        ]}
      />

      <Animated.View
        pointerEvents="none"
        style={[
          styles.activeBubble,
          {
            opacity: activeProgress,
            transform: [
              { translateY: bubbleTranslateY },
              { scale: bubbleScale },
            ],
          },
        ]}
      >
        <Icon
          color={PRIMARY_COLOR}
          size={iconSize}
          strokeWidth={ICON_STROKE_WIDTH}
        />
      </Animated.View>

      <Animated.View
        style={[
          styles.iconWrap,
          {
            opacity: inlineIconOpacity,
          },
        ]}
      >
        <Icon
          color={INACTIVE_COLOR}
          size={iconSize}
          strokeWidth={ICON_STROKE_WIDTH}
        />
      </Animated.View>

      <Text
        numberOfLines={1}
        style={[
          styles.tabLabel,
          { color: focused ? PRIMARY_COLOR : INACTIVE_COLOR },
        ]}
      >
        {label}
      </Text>
    </Pressable>
  );
}

function FloatingTabBar({
  descriptors,
  insets,
  navigation,
  state,
  tabs,
}: FloatingTabBarProps) {
  const tabByName = useMemo(() => {
    return tabs.reduce<Record<string, AppTabItem>>((items, tab) => {
      items[tab.name] = tab;
      return items;
    }, {});
  }, [tabs]);

  const currentRouteName = state.routes[state.index]?.name;

  if (!currentRouteName || !tabByName[currentRouteName]) {
    return null;
  }

  return (
    <View
      pointerEvents="box-none"
      style={[
        styles.tabBarFrame,
        {
          bottom: Math.max(insets.bottom + 10, 20),
        },
      ]}
    >
      <View style={styles.tabBarContainer}>
        {state.routes.map((route, index) => {
          const tab = tabByName[route.name];

          if (!tab) {
            return null;
          }

          const descriptor = descriptors[route.key];
          const focused = state.index === index;
          const handlePress = () => {
            const event = navigation.emit({
              canPreventDefault: true,
              target: route.key,
              type: "tabPress",
            });

            if (!focused && !event.defaultPrevented) {
              navigation.navigate(route.name);
            }
          };

          return (
            <AppTabButton
              descriptor={descriptor}
              focused={focused}
              key={route.key}
              onPress={handlePress}
              tab={tab}
            />
          );
        })}
      </View>
    </View>
  );
}

export function AppBottomTabs({
  hiddenScreens = [],
  tabs,
}: AppBottomTabsProps) {
  const titleByRoute = getTitleByRoute([...tabs, ...hiddenScreens]);

  return (
    <Tabs
      screenOptions={({ route }) => ({
        header: () => (
          <AppTopBar routeName={route.name} titleByRoute={titleByRoute} />
        ),
        headerShown: true,
        tabBarHideOnKeyboard: true,
      })}
      tabBar={(props) => <FloatingTabBar {...props} tabs={tabs} />}
    >
      {tabs.map((tab) => (
        <Tabs.Screen
          key={tab.name}
          name={tab.name}
          options={{
            title: tab.title,
          }}
        />
      ))}
    </Tabs>
  );
}

const styles = StyleSheet.create({
  activeBubble: {
    alignItems: "center",
    backgroundColor: TAB_BAR_BACKGROUND,
    borderRadius: 23,
    height: 46,
    justifyContent: "center",
    position: "absolute",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.08,
    shadowRadius: 6,
    top: -19,
    width: 46,
    zIndex: 14,
  },
  activeNotch: {
    alignSelf: "center",
    backgroundColor: PAGE_BACKGROUND,
    borderRadius: 27,
    height: 54,
    position: "absolute",
    top: -23,
    width: 54,
    zIndex: 6,
  },
  iconWrap: {
    alignItems: "center",
    height: 30,
    justifyContent: "center",
    zIndex: 8,
  },
  tabBarContainer: {
    alignItems: "center",
    backgroundColor: TAB_BAR_BACKGROUND,
    borderRadius: 38,
    flexDirection: "row",
    minHeight: 76,
    overflow: "visible",
    paddingHorizontal: 10,
    paddingVertical: 8,
    position: "relative",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.16,
    shadowRadius: 22,
    elevation: 14,
  },
  tabBarFrame: {
    left: 24,
    position: "absolute",
    right: 24,
  },
  tabButton: {
    alignItems: "center",
    flex: 1,
    height: 62,
    justifyContent: "center",
    minWidth: 0,
    paddingHorizontal: 2,
    position: "relative",
  },
  tabLabel: {
    fontSize: 11,
    fontWeight: "800",
    marginTop: 4,
    zIndex: 12,
  },
});
