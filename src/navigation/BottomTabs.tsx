import React from "react";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { Ionicons } from "@expo/vector-icons";
import HomeScreen from "../screens/HomeScreen";
import ClientScreen from "../screens/ClientScreen";
import ActionScreen from "../screens/ActionScreen";
import ContentScreen from "../screens/ContentScreen";
import AccountScreen from "../screens/AccountScreen";
import { User } from "lucide-react-native";
import IntegrationScreen from "../screens/IntegrationScreen";

const Tab = createBottomTabNavigator();

export default function BottomTabs() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarShowLabel: true,
        tabBarActiveTintColor: "#72e3ad", // 🌿 Supabase green
        tabBarInactiveTintColor: "#9CA3AF", // soft neutral gray
        detachInactiveScreens: false,
        tabBarStyle: {
          backgroundColor: "#111827", // dark Supabase base
          borderTopColor: "#1F2937", // subtle separator
          height: 64,
          paddingBottom: 6,
          paddingTop: 6,
          elevation: 10,
          shadowColor: "#000",
          shadowOpacity: 0.15,
          shadowRadius: 8,
        },
        tabBarLabelStyle: {
          fontSize: 11,
          fontWeight: "600",
          letterSpacing: 0.3,
          marginTop: 2,
        },
        tabBarIcon: ({ color, size }) => {
          let iconName: keyof typeof Ionicons.glyphMap = "home";

          if (route.name === "Home") iconName = "home-outline";
          else if (route.name === "Clients") iconName = "people-outline";
          else if (route.name === "Action") iconName = "flash-outline";
          else if (route.name === "Content") iconName = "document-text-outline";
          else if (route.name === "Account") iconName = "person-circle-outline";

          return <Ionicons name={iconName} size={size} color={color} />;
        },
      })}
    >
      <Tab.Screen name="Home" component={HomeScreen} />
      <Tab.Screen name="Clients" component={ClientScreen} />
      <Tab.Screen name="Action" component={ActionScreen} />
      <Tab.Screen name="Content" component={ContentScreen} />
      <Tab.Screen
        name="Account"
        component={AccountScreen}
        options={{
          tabBarIcon: ({ color }) => <User color={color} size={22} />,
        }}

      />
    </Tab.Navigator>
  );
}
