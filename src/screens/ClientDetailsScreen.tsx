import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  TextInput,
  KeyboardAvoidingView,
  Platform,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons, MaterialIcons } from "@expo/vector-icons";
import { useRoute, RouteProp } from "@react-navigation/native";

type RootStackParamList = {
  ClientDetails: {
    client: {
      name?: string;
      company?: string;
      phone?: string;
      email?: string;
      dealValue?: string;
      source?: string;
    };
  };
};

type ClientDetailsRouteProp = RouteProp<RootStackParamList, "ClientDetails">;

export default function ClientDetailsScreen({ navigation }: any) {
  const route = useRoute<ClientDetailsRouteProp>();
  const { client } = route.params;

  const [note, setNote] = useState("");

  // 🔹 Merge real client data with fallback demo values
  const clientData = {
    name: client?.name || "John Doe",
    company: client?.company || "Pixel Studio Pvt. Ltd.",
    phone: client?.phone || "+91 98765 43210",
    email: client?.email || "john.doe@email.com",
    dealValue: client?.dealValue || "₹85,000",
    source: client?.source || "Website Form",
    notes: [
      { text: "Initial meeting scheduled", date: "Nov 2, 2025" },
      { text: "Requested package details via email", date: "Nov 1, 2025" },
    ],
    activity: [
      { text: "Lead created from CRM sync", date: "Oct 31, 2025, 11:23 AM" },
      { text: "Follow-up reminder set", date: "Nov 1, 2025, 9:00 AM" },
    ],
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* 🔙 Header */}
      <View style={styles.topBar}>
        <TouchableOpacity onPress={() => navigation?.goBack()}>
          <Ionicons name="arrow-back" size={22} color="#72e3ad" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Lead Details</Text>
        <View style={{ width: 24 }} />
      </View>

      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        <ScrollView
          contentContainerStyle={{ paddingBottom: 90 }}
          showsVerticalScrollIndicator={false}
        >
          {/* 🧍 Profile Section */}
          <View style={styles.header}>
            <View style={styles.avatar}>
              <Ionicons name="person" size={28} color="#111827" />
            </View>
            <View>
              <Text style={styles.name}>{clientData.name}</Text>
              <Text style={styles.company}>{clientData.company}</Text>
              <View style={styles.statusBadge}>
                <Text style={styles.statusText}>Active Lead</Text>
              </View>
            </View>
          </View>

          {/* ☎️ Contact Info */}
          <View style={styles.infoCard}>
            <Text style={styles.label}>Phone</Text>
            <Text style={styles.value}>{clientData.phone}</Text>

            <Text style={styles.label}>Email</Text>
            <Text style={styles.value}>{clientData.email}</Text>

            <Text style={styles.label}>Deal Value</Text>
            <Text style={styles.value}>{clientData.dealValue}</Text>

            <Text style={styles.label}>Source</Text>
            <Text style={styles.value}>{clientData.source}</Text>
          </View>

          {/* 🗒 Notes Section */}
          <Text style={styles.sectionTitle}>Notes</Text>
          {clientData.notes.map((n, i) => (
            <View key={i} style={styles.noteItem}>
              <Text style={styles.noteText}>{n.text}</Text>
              <Text style={styles.noteDate}>{n.date}</Text>
            </View>
          ))}

          {/* ⚡ Activity Log */}
          <Text style={styles.sectionTitle}>Recent Activity</Text>
          {clientData.activity.map((a, i) => (
            <View key={i} style={styles.activityItem}>
              <Ionicons
                name="time-outline"
                size={16}
                color="#72e3ad"
                style={{ marginRight: 6 }}
              />
              <View>
                <Text style={styles.activityText}>{a.text}</Text>
                <Text style={styles.activityDate}>{a.date}</Text>
              </View>
            </View>
          ))}
        </ScrollView>

        {/* 📝 Fixed Input Field */}
        <View style={styles.inputContainer}>
          <TextInput
            style={styles.textInput}
            placeholder="Add a note or message..."
            placeholderTextColor="#9ca3af"
            value={note}
            onChangeText={setNote}
          />
          <TouchableOpacity
            style={styles.sendBtn}
            onPress={() => {
              if (note.trim()) {
                console.log("New note:", note);
                setNote("");
              }
            }}
          >
            <Ionicons name="send" size={18} color="#72e3ad" />
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#0b1120" },
  topBar: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  headerTitle: { color: "#e5e7eb", fontSize: 18, fontWeight: "600" },
  header: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 20,
    marginTop: 10,
    marginBottom: 16,
  },
  avatar: {
    backgroundColor: "#72e3ad",
    borderRadius: 40,
    width: 48,
    height: 48,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 12,
  },
  name: { color: "#fff", fontSize: 18, fontWeight: "600" },
  company: { color: "#9ca3af", fontSize: 14 },
  statusBadge: {
    backgroundColor: "#72e3ad33",
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
    marginTop: 6,
    alignSelf: "flex-start",
  },
  statusText: { color: "#72e3ad", fontSize: 12, fontWeight: "500" },
  infoCard: {
    backgroundColor: "#1f2937",
    marginHorizontal: 16,
    borderRadius: 12,
    padding: 16,
    marginBottom: 20,
  },
  label: { color: "#9ca3af", fontSize: 12, marginTop: 8 },
  value: { color: "#fff", fontSize: 14, fontWeight: "500" },
  sectionTitle: {
    color: "#72e3ad",
    fontSize: 16,
    fontWeight: "600",
    marginHorizontal: 16,
    marginBottom: 8,
  },
  noteItem: {
    backgroundColor: "#1f2937",
    marginHorizontal: 16,
    borderRadius: 8,
    padding: 12,
    marginBottom: 8,
  },
  noteText: { color: "#e5e7eb", fontSize: 14 },
  noteDate: { color: "#9ca3af", fontSize: 12, marginTop: 4 },
  activityItem: {
    flexDirection: "row",
    alignItems: "flex-start",
    backgroundColor: "#111827",
    marginHorizontal: 16,
    borderRadius: 8,
    padding: 10,
    marginBottom: 6,
  },
  activityText: { color: "#e5e7eb", fontSize: 14 },
  activityDate: { color: "#9ca3af", fontSize: 12, marginTop: 2 },
  inputContainer: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#1a1f2e",
    paddingHorizontal: 12,
    paddingVertical: 10,
  },
  textInput: { flex: 1, color: "#fff", fontSize: 14 },
  sendBtn: { marginLeft: 10 },
});
