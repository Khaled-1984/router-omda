import { Tabs } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Platform } from "react-native";
import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import { colors } from "@/components/router-ui";

const iconColor = (color: string | undefined) => color ?? colors.muted;

export default function TabLayout() {
  const insets = useSafeAreaInsets();
  const bottomPadding = Platform.OS === "web" ? 12 : Math.max(insets.bottom, 8);
  return <Tabs screenOptions={{ headerShown: false, tabBarActiveTintColor: colors.cyan, tabBarInactiveTintColor: colors.muted, tabBarStyle: { backgroundColor: colors.card, borderTopColor: colors.border, height: 62 + bottomPadding, paddingTop: 7, paddingBottom: bottomPadding }, tabBarLabelStyle: { fontSize: 11, fontWeight: "700" } }}>
    <Tabs.Screen name="index" options={{ title: "الرئيسية", tabBarIcon: ({ color }) => <MaterialIcons name="dashboard" size={22} color={iconColor(color as string | undefined)} /> }} />
    <Tabs.Screen name="router" options={{ title: "تحكم الراوتر", tabBarIcon: ({ color }) => <MaterialIcons name="router" size={22} color={iconColor(color as string | undefined)} /> }} />
    <Tabs.Screen name="devices" options={{ title: "الأجهزة", tabBarIcon: ({ color }) => <MaterialIcons name="devices" size={22} color={iconColor(color as string | undefined)} /> }} />
    <Tabs.Screen name="usage" options={{ title: "الاستهلاك", tabBarIcon: ({ color }) => <MaterialIcons name="bar-chart" size={22} color={iconColor(color as string | undefined)} /> }} />
    <Tabs.Screen name="settings" options={{ title: "الإعدادات", tabBarIcon: ({ color }) => <MaterialIcons name="settings" size={22} color={iconColor(color as string | undefined)} /> }} />
  </Tabs>;
}
