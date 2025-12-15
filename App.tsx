import React from "react";
import { Provider } from "react-redux";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { StatusBar } from "expo-status-bar";
import AppNavigator from "./src/navigation";
import { store } from "./src/redux/store/authStore";

export default function App() {
  return (
    <Provider store={store}>
      <StatusBar style="light" />

      <SafeAreaProvider>
        <AppNavigator />
      </SafeAreaProvider>
    </Provider>
  );
}
