import React from "react";
import { DefaultTheme, NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import BottomTabs from "./BottomTabs";
import LoginScreen from "../screens/LoginScreen";
import EditProfileScreen from "../screens/EditProfileScreen";
import IntegrationScreen from "../screens/IntegrationScreen";
import { useAppSelector } from "../hooks";
import LeadFormScreen from "../screens/LeadFormScreen";
import CreateLeadFormScreen from "../screens/CreateLeadFormScreen";
import OnboardingScreen from "../screens/OnboardingScreen";
import { RootStackParamList } from "./AppNavigator";
import ClientDetailsScreen from "../screens/ClientDetailsScreen";

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function AppNavigator() {
  const user = useAppSelector((s) => s.auth.user);
  const isOnboarded = false;

  const DarkTheme = {
    ...DefaultTheme,
    dark: true,
    colors: {
      ...DefaultTheme.colors,
      primary: "#72e3ad",
      background: "#111827", // 👈 critical
      card: "#111827", // 👈 header/transition layer
      text: "#F9FAFB",
      border: "#1F2937",
      notification: "#72e3ad",
    },
  };

  return (
    <NavigationContainer theme={DarkTheme}>
      <Stack.Navigator
        screenOptions={{
          headerShown: false,
          animation: "fade",
          contentStyle: { backgroundColor: "#111827" },
        }}
      >
        {/* Auth flow */}
        {!user ? (
          <Stack.Screen name="Login" component={LoginScreen} />
        ) : !isOnboarded ? (
          <Stack.Screen name="Onboarding" component={OnboardingScreen} />
        ) : null}

        {/* Always register Main so reset() can work */}
        <Stack.Screen name="Main" component={BottomTabs} />

        {/* Other screens */}
        <Stack.Screen name="EditProfile" component={EditProfileScreen} />
        <Stack.Screen name="IntegrationScreen" component={IntegrationScreen} />
        <Stack.Screen name="LeadFormScreen" component={LeadFormScreen} />
        <Stack.Screen
          name="CreateLeadFormScreen"
          component={CreateLeadFormScreen}
        />
        <Stack.Screen
          name="ClientDetailsScreen"
          component={ClientDetailsScreen}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
{
  /* <Stack.Navigator
        screenOptions={{
          headerShown: false,
          animation: "fade",
          contentStyle: { backgroundColor: "#111827" },
        }}
      > */
}
{
  /* 🔐 Auth flow */
}
{
  /* {!user ? (
          <Stack.Screen name="Login" component={LoginScreen} />
        ) : !isOnboarded ? ( */
}
{
  /* // 🎯 show onboarding after login */
}
{
  /* <Stack.Screen name="Onboarding" component={OnboardingScreen} />
        ) : ( */
}
{
  /* <> */
}
{
  /* 🌿 Main App */
}
{
  /* <Stack.Screen name="Main" component={BottomTabs} /> */
}

{
  /* 🔒 Private internal pages */
}
{
  /* <Stack.Screen name="EditProfile" component={EditProfileScreen} />
            <Stack.Screen
              name="IntegrationScreen"
              component={IntegrationScreen}
            />
            <Stack.Screen name="LeadFormScreen" component={LeadFormScreen} />
            <Stack.Screen
              name="CreateLeadFormScreen"
              component={CreateLeadFormScreen}
            />
          </>
        )}
      </Stack.Navigator> */
}
