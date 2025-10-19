import React, { useState } from "react";
import { View, Text, TouchableOpacity, StyleSheet, Image } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import AddButton from "../components/AddButton";
import { useNavigation } from "@react-navigation/native";
import Header from "../components/Header";
import NotificationBanner from "../components/NotificationBanner";

export default function LeadFormScreen() {
    const forms = []; // 👈 Replace later with dynamic data

    const navigation = useNavigation()

    const handleAddForm = () => {
        alert("Create New Lead Form Pressed");
    };

    const [notification, setNotification] = useState({ visible: false, message: "", type: "success" });

    const showNotification = (message: any, type = "success") => {
        setNotification({ visible: true, message, type });
    };
    return (
        <SafeAreaView style={styles.container}>
            {/* Header */}
            <Header title={"Lead Forms"} />

            {/* Content */}
            {forms.length === 0 ? (
                <View style={styles.emptyState}>
                    <Ionicons name="document-text-outline" size={60} color="#72e3ad" />
                    <Text style={styles.emptyTitle}>No forms created yet</Text>
                    <Text style={styles.emptySubtitle}>
                        Create your first lead form to capture leads instantly.
                    </Text>
                </View>
            ) : (
                <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
                    {/* 👇 This will later render actual lead forms */}
                    <Text style={{ color: "#F9FAFB" }}>Your Lead Forms List Here</Text>
                </View>
            )}

            <AddButton link="CreateLeadFormScreen" />
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#111827",
    },
    emptyState: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        paddingHorizontal: 24,
    },
    emptyTitle: {
        color: "#F9FAFB",
        fontSize: 18,
        fontWeight: "700",
        marginTop: 16,
    },
    emptySubtitle: {
        color: "#9CA3AF",
        fontSize: 14,
        textAlign: "center",
        marginTop: 6,
        lineHeight: 20,
    },

});
