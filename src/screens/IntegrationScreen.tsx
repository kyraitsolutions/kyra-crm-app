import React from "react";
import {
    View,
    Text,
    TouchableOpacity,
    TextInput,
    ScrollView,
    StyleSheet,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { SafeAreaView } from "react-native-safe-area-context";
import ProplanBanner from "../components/ProplanBanner";
import { useNavigation } from "@react-navigation/native";
import Header from "../components/Header";

export default function IntegrationScreen() {

    const navigation = useNavigation();
    type Integration = {
        name: string;
        description: string;
        status: string;
        connected: boolean;
        icon: keyof typeof Ionicons.glyphMap;
    };

    const integrations: Integration[] = [
        {
            name: "Kyra Lead Forms",
            description:
                "Create lead forms using Kyra's simple form builder and receive instant alerts for new leads.",
            status: "Configure",
            connected: true,
            icon: "document-text-outline",
        },
        {
            name: "Facebook",
            description:
                "Receive new leads from Facebook & Instagram Lead Ads in your Kyra Leads account.",
            status: "Connect",
            connected: false,
            icon: "logo-facebook",
        },
        {
            name: "Google Forms",
            description:
                "Automatically capture new responses from Google Forms as leads in your Kyra Leads account.",
            status: "Connect",
            connected: false,
            icon: "logo-google",
        },
        {
            name: "LinkedIn",
            description:
                "Receive new leads from LinkedIn Lead Generation Ads in your Kyra Leads account.",
            status: "Connect",
            connected: false,
            icon: "logo-linkedin",
        },
        {
            name: "Webhooks",
            description:
                "Use webhooks to send leads from other sources directly into your Kyra Leads account.",
            status: "Connect",
            connected: false,
            icon: "git-network-outline",
        },
        {
            name: "WhatsApp",
            description:
                "Automatically send follow-ups, reminders, and messages to your leads via WhatsApp Business API.",
            status: "Connect",
            connected: false,
            icon: "logo-whatsapp", // ✅ Ionicons built-in WhatsApp icon
        },
        { name: "Gmail", icon: "mail-outline", description: "Send and track emails to your leads.", status: "Connect", connected: false },
        { name: "Google Sheets", icon: "grid-outline", description: "Sync your leads to Google Sheets automatically.", status: "Connect", connected: false },
    ];

    return (
        <SafeAreaView style={styles.container}>
            {/* Header */}
            <Header title="Integrations" />

            {/* Search Box */}
            <View style={styles.searchBox}>
                <Ionicons name="search" size={18} color="#9CA3AF" />
                <TextInput
                    placeholder="Search integrations..."
                    placeholderTextColor="#9CA3AF"
                    style={styles.searchInput}
                />
            </View>

            {/* Tabs */}
            <View style={styles.tabs}>
                <Text style={[styles.tab, styles.activeTab]}>Lead Sources</Text>
                <Text style={styles.tab}>Import/Export</Text>
            </View>

            <ScrollView contentContainerStyle={{ paddingBottom: 40 }}>
                {/* Banner */}
                <View style={styles.banner}>
                    <Ionicons name="git-branch-outline" size={18} color="#111827" />
                    <View style={{ flex: 1, marginLeft: 10 }}>
                        <Text style={styles.bannerTitle}>SET UP LEAD DISTRIBUTION</Text>
                        <Text style={styles.bannerText}>
                            Automatically share leads with other recipients via lead
                            distribution rules
                        </Text>
                    </View>
                    <Ionicons name="chevron-forward" size={20} color="#111827" />
                </View>

                {/* Integration List */}
                {integrations.map((item, index) => (
                    <View key={index} style={styles.integrationCard}>
                        <View style={styles.iconCircle}>
                            <Ionicons name={item.icon} size={22} color="#72e3ad" />
                        </View>
                        <View style={{ flex: 1 }}>
                            <Text style={styles.integrationTitle}>{item.name}</Text>
                            <Text style={styles.integrationDesc}>{item.description}</Text>
                            <Text
                                style={[
                                    styles.status,
                                    { color: item.connected ? "#72e3ad" : "#9CA3AF" },
                                ]}
                            >
                                {item.connected ? "Connected" : "Not Connected"}
                            </Text>
                        </View>
                        <TouchableOpacity>
                            <Text
                                style={[
                                    styles.actionButton,
                                    { color: item.connected ? "#72e3ad" : "#72e3ad" },
                                ]}
                            >
                                {item.status} →
                            </Text>
                        </TouchableOpacity>
                    </View>
                ))}
            </ScrollView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#111827",
    },
    searchBox: {
        flexDirection: "row",
        alignItems: "center",
        backgroundColor: "#1F2937",
        borderRadius: 10,
        margin: 16,
        paddingHorizontal: 12,
        paddingVertical: 8,
    },
    searchInput: {
        flex: 1,
        marginLeft: 8,
        fontSize: 14,
        color: "#F9FAFB",
    },
    tabs: {
        flexDirection: "row",
        justifyContent: "space-around",
        borderBottomWidth: 1,
        borderBottomColor: "#1F2937",
        marginBottom: 12,
    },
    tab: {
        fontSize: 14,
        color: "#9CA3AF",
        paddingVertical: 8,
    },
    activeTab: {
        color: "#72e3ad",
        borderBottomWidth: 2,
        borderBottomColor: "#72e3ad",
        fontWeight: "700",
    },
    banner: {
        flexDirection: "row",
        alignItems: "center",
        backgroundColor: "#72e3ad",
        marginHorizontal: 16,
        borderRadius: 10,
        padding: 12,
        marginBottom: 20,
    },
    bannerTitle: {
        color: "#111827",
        fontWeight: "700",
        fontSize: 13,
    },
    bannerText: {
        color: "#111827",
        fontSize: 12,
        marginTop: 2,
    },
    integrationCard: {
        flexDirection: "row",
        alignItems: "flex-start",
        backgroundColor: "#1F2937",
        borderBottomWidth: 1,
        borderBottomColor: "#272C35",
        padding: 14,
    },
    iconCircle: {
        width: 38,
        height: 38,
        borderRadius: 19,
        backgroundColor: "#111827",
        justifyContent: "center",
        alignItems: "center",
        marginRight: 12,
    },
    integrationTitle: {
        fontSize: 15,
        fontWeight: "600",
        color: "#F9FAFB",
    },
    integrationDesc: {
        color: "#9CA3AF",
        fontSize: 12,
        marginTop: 4,
        marginBottom: 6,
    },
    status: {
        fontSize: 12,
        marginBottom: 4,
    },
    actionButton: {
        fontSize: 13,
        fontWeight: "700",
    },
});
