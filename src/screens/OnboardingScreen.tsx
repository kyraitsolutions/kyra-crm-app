import React, { useState } from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { useNavigation } from "@react-navigation/native";
import type { NativeStackNavigationProp } from "@react-navigation/native-stack";
import type { RootStackParamList } from "../navigation/AppNavigator";

type OnboardingNavProp = NativeStackNavigationProp<RootStackParamList, "Onboarding">;

export default function OnboardingScreen() {
  const navigation = useNavigation<OnboardingNavProp>();
  const [step, setStep] = useState(0);

  const questions = [
    "What is your business name?",
    "How many team members do you have?",
    "What is your primary goal with Kyra CRM?",
  ];

  const handleNext = () => {
    if (step < questions.length - 1) {
      setStep(step + 1);
    } else {
      // ✅ Type-safe navigation now works
      navigation.reset({
        index: 0,
        routes: [{ name: "Main" }],
      });
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Welcome 👋</Text>
      <Text style={styles.subtitle}>Let's get to know you better!</Text>

      <View style={styles.card}>
        <Text style={styles.question}>{questions[step]}</Text>

        <TouchableOpacity onPress={handleNext} style={styles.button}>
          <Text style={styles.buttonText}>
            {step < questions.length - 1 ? "Next" : "Finish"}
          </Text>
        </TouchableOpacity>
      </View>

      <Text style={styles.progress}>
        {step + 1} / {questions.length}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#111827",
    alignItems: "center",
    justifyContent: "center",
    padding: 24,
  },
  title: {
    fontSize: 28,
    color: "#fff",
    fontWeight: "700",
    marginBottom: 10,
  },
  subtitle: {
    color: "#9CA3AF",
    fontSize: 14,
    marginBottom: 40,
  },
  card: {
    backgroundColor: "#1F2937",
    padding: 30,
    borderRadius: 20,
    alignItems: "center",
    width: "100%",
  },
  question: {
    color: "#fff",
    fontSize: 18,
    textAlign: "center",
    marginBottom: 40,
  },
  button: {
    backgroundColor: "#72e3ad",
    paddingVertical: 14,
    paddingHorizontal: 40,
    borderRadius: 10,
  },
  buttonText: {
    color: "#111827",
    fontWeight: "bold",
    fontSize: 16,
  },
  progress: {
    color: "#9CA3AF",
    fontSize: 12,
    marginTop: 30,
  },
});
