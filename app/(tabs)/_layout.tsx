import { Tabs } from "expo-router";
import React from "react";

import { HapticTab } from "@/components/haptic-tab";
import MaterialIcons from "@expo/vector-icons/MaterialIcons";

import { Colors } from "@/constants/theme";
import { useColorScheme } from "@/hooks/use-color-scheme";

export default function TabLayout() {
  const colorScheme = useColorScheme();

  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: Colors[colorScheme ?? "light"].tint,
        headerShown: false,
        tabBarButton: HapticTab,
      }}
    >
      <Tabs.Screen
        name="home"
        options={{
          title: "Home",
          tabBarIcon: ({ color }) => (
            <MaterialIcons name="home" size={24} color="#595959" />
          ),
        }}
      />

      <Tabs.Screen
        name="1md2"
        options={{
          title: "Primeiro",
          tabBarIcon: ({ color }) => (
            <MaterialIcons name="html" size={24} color="#595959" />
          ),
        }}
      />
      <Tabs.Screen
        name="2md2"
        options={{
          title: "Segundo",
          tabBarIcon: ({ color }) => (
            <MaterialIcons name="css" size={24} color="#B2008C" />
          ),
        }}
      />
      <Tabs.Screen
        name="3md2"
        options={{
          title: "Terceiro",
          tabBarIcon: ({ color }) => (
            <MaterialIcons name="javascript" size={24} color="#D90404" />
          ),
        }}
      />
    </Tabs>
  );
}
