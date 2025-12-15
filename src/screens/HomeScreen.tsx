import React from "react";
import { View, Text, ScrollView, TouchableOpacity, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { SafeAreaView } from "react-native-safe-area-context";
import ProplanBanner from "../components/ProplanBanner";

export default function HomeScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <ProplanBanner />

      <ScrollView contentContainerStyle={{ padding: 16 }}>
        {/* Greeting */}
        <Text style={styles.greeting}>👋 Hi Abhijeet</Text>
        <Text style={styles.subtitle}>You have 5 new leads and 3 follow-ups today</Text>

        {/* Quick Stats */}
        <View style={styles.statsRow}>
          {["New Leads", "Follow-ups", "Deals"].map((label, i) => (
            <View key={i} style={styles.statCard}>
              <Text style={styles.statValue}>{[24, 8, 3][i]}</Text>
              <Text style={styles.statLabel}>{label}</Text>
            </View>
          ))}
        </View>

        {/* Upcoming Tasks */}
        <Text style={styles.sectionTitle}>Upcoming Actions</Text>
        <View style={styles.card}>
          <Text style={styles.listItem}>📞 Call Roanna — Today 3 PM</Text>
          <Text style={styles.listItem}>💬 Follow up with Maisie — Tomorrow</Text>
        </View>

        {/* Recent Activity */}
        <Text style={styles.sectionTitle}>Recent Activity</Text>
        <View style={styles.card}>
          <Text style={styles.listItem}>🧲 Lead added — Sarah (LinkedIn)</Text>
          <Text style={styles.listItem}>🗒️ Note updated for Leroy Glass</Text>
        </View>

        {/* Quick Actions */}
        <View style={styles.quickActions}>
          <TouchableOpacity style={styles.actionBtn}>
            <Ionicons name="add" size={22} color="#111827" />
            <Text style={styles.actionText}>Add Lead</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.actionBtn}>
            <Ionicons name="call" size={22} color="#111827" />
            <Text style={styles.actionText}>Schedule Call</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.actionBtn}>
            <Ionicons name="chatbubble-ellipses" size={22} color="#111827" />
            <Text style={styles.actionText}>Message</Text>
          </TouchableOpacity>
        </View>

        {/* Tip */}
        <Text style={styles.tip}>💡 Follow-ups within 1 hour boost conversion rates.</Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#111827", height: "80%" },
  greeting: { fontSize: 22, fontWeight: "700", color: "#F9FAFB" },
  subtitle: { color: "#9CA3AF", marginTop: 4, marginBottom: 20 },
  statsRow: { flexDirection: "row", justifyContent: "space-between", gap: 10 },
  statCard: {
    flex: 1,
    backgroundColor: "#1F2937",
    marginHorizontal: 0,
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: "center",
  },
  statValue: { color: "#72e3ad", fontSize: 18, fontWeight: "700" },
  statLabel: { color: "#9CA3AF", fontSize: 12 },
  sectionTitle: {
    color: "#72e3ad",
    fontSize: 13,
    fontWeight: "700",
    marginTop: 24,
    marginBottom: 6,
  },
  card: {
    backgroundColor: "#1F2937",
    borderRadius: 10,
    padding: 12,
  },
  listItem: { color: "#E5E7EB", fontSize: 14, marginVertical: 2 },
  quickActions: {
    gap: 10,
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 28,
  },
  actionBtn: {
    backgroundColor: "#72e3ad",
    flex: 1,
    // marginHorizontal: 4,
    borderRadius: 10,
    alignItems: "center",
    paddingVertical: 12,
  },
  actionText: {
    color: "#111827",
    fontWeight: "600",
    fontSize: 13,
    marginTop: 4,
  },
  tip: {
    color: "#9CA3AF",
    fontSize: 12,
    textAlign: "center",
    marginTop: 24,
  },
});
