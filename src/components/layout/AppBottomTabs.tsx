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
const ACCENT_COLOR = "#F5A623";
const ICON_STROKE_WIDTH = 2.4;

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
  const tabBarLabel = descriptor.options.tabBarLabel;
  const label =
    typeof tabBarLabel === "string"
      ? tabBarLabel
      : descriptor.options.title ?? tab.title;

  useEffect(() => {
    Animated.timing(activeProgress, {
      duration: focused ? 150 : 110,
      easing: Easing.out(Easing.quad),
      toValue: focused ? 1 : 0,
      useNativeDriver: true,
    }).start();
  }, [activeProgress, focused]);

  const iconScale = activeProgress.interpolate({
    inputRange: [0, 1],
    outputRange: [1, 1.12],
  });
  const iconTranslateY = activeProgress.interpolate({
    inputRange: [0, 1],
    outputRange: [0, -3],
  });
  const dotScale = activeProgress.interpolate({
    inputRange: [0, 1],
    outputRange: [0.4, 1],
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
        style={[
          styles.iconWrap,
          {
            transform: [{ translateY: iconTranslateY }, { scale: iconScale }],
          },
        ]}
      >
        <Icon
          color={focused ? PRIMARY_COLOR : INACTIVE_COLOR}
          size={25}
          strokeWidth={focused ? 2.8 : ICON_STROKE_WIDTH}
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

      <Animated.View
        style={[
          styles.activeDot,
          {
            opacity: activeProgress,
            transform: [{ scale: dotScale }],
          },
        ]}
      />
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
  activeDot: {
    backgroundColor: ACCENT_COLOR,
    borderRadius: 3,
    height: 5,
    marginTop: 4,
    width: 5,
  },
  iconWrap: {
    height: 28,
    justifyContent: "center",
  },
  tabBarContainer: {
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    borderRadius: 38,
    flexDirection: "row",
    minHeight: 78,
    paddingHorizontal: 10,
    paddingVertical: 8,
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
  },
  tabLabel: {
    fontSize: 12,
    fontWeight: "800",
    marginTop: 2,
  },
});
