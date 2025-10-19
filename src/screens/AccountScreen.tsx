import React from "react";
import {
    View,
    Text,
    TouchableOpacity,
    ScrollView,
    StyleSheet,
} from "react-native";
import { useNavigation } from "@react-navigation/native";
import { ChevronRight, User } from "lucide-react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { StatusBar } from "expo-status-bar";
import ProplanBanner from "../components/ProplanBanner";
const AccountScreen = () => {
    const navigation = useNavigation();
    const preferences = [
        { name: "Settings", link: "SettingScreen" },
        { name: "Lead Forms", link: "LeadFormScreen" },
        { name: "Integrations", link: "IntegrationScreen" },
        { name: "WhatsApp Automations", link: "WhatsAppAutomationScreen" },
        { name: "Advanced Analytics", link: "AdvancedAnalyticScreen" },
        { name: "Invite Team", link: "InviteTeamScreen" }
    ];

    const support = [
        { name: "User Guide", link: "UserGuideScreen" },
        { name: "Privacy Policy", link: "PrivacyPolicyScreen" },
        { name: "Help & Support", link: "HelpAndSupportScreen" },
    ]


    return (
        <SafeAreaView style={{ flex: 1, backgroundColor: "#111827" }}>
            <StatusBar style="light" />
            <ScrollView style={styles.container}>
                <ProplanBanner />

                {/* Profile Section */}
                <TouchableOpacity onPress={() => navigation.navigate("EditProfile")}>
                    <View style={styles.profileSection}>
                        <View style={styles.avatar}>
                            <User color="#111827" size={22} />
                        </View>
                        <View>
                            <Text style={styles.profileName}>Abhijeet</Text>
                            <Text style={styles.profileEmail}>kyraitsolutions@gmail.com</Text>
                            <Text style={styles.profileCompany}>Demo Company</Text>
                        </View>
                    </View>
                </TouchableOpacity>

                {/* Subscription Card */}
                <View style={styles.subscriptionCard}>
                    <Text style={styles.subscriptionTitle}>UPGRADE YOUR PLAN</Text>
                    <Text style={styles.subscriptionSubtitle}>
                        You’re currently on the free plan
                    </Text>
                </View>

                {/* Account Preferences */}
                <Text style={styles.sectionTitle}>Account Preferences</Text>
                <View style={styles.sectionContainer}>
                    {preferences.map((item, index) => (
                        <TouchableOpacity key={index} style={styles.listItem} onPress={() => navigation.navigate(item.link)}>
                            <Text style={styles.listItemText}>{item.name}</Text>
                            <ChevronRight color="#9CA3AF" size={20} />
                        </TouchableOpacity>
                    ))}
                </View>

                {/* Customer Support */}
                <Text style={styles.sectionTitle}>Customer Support</Text>
                <View style={styles.sectionContainer}>
                    {support.map((item, index) => (
                        <TouchableOpacity key={index} style={styles.listItem} onPress={() => navigation.navigate(item.link)}>
                            <Text style={styles.listItemText}>{item.name}</Text>
                            <ChevronRight color="#9CA3AF" size={20} />
                        </TouchableOpacity>
                    ))}
                </View>

                <View style={{ height: 40 }} />
            </ScrollView>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },

    // === PROFILE SECTION ===
    profileSection: {
        flexDirection: "row",
        alignItems: "center",
        padding: 16,
        backgroundColor: "#1F2937",
        borderBottomWidth: 1,
        borderBottomColor: "#272C35",
    },
    avatar: {
        width: 56,
        height: 56,
        borderRadius: 28,
        backgroundColor: "#72e3ad",
        justifyContent: "center",
        alignItems: "center",
        marginRight: 14,
    },
    profileName: {
        fontSize: 18,
        fontWeight: "700",
        color: "#F9FAFB",
    },
    profileEmail: {
        fontSize: 14,
        color: "#9CA3AF",
        marginTop: 2,
    },
    profileCompany: {
        fontSize: 13,
        color: "#6B7280",
        marginTop: 1,
    },

    // === SUBSCRIPTION CARD ===
    subscriptionCard: {
        margin: 16,
        padding: 18,
        borderRadius: 12,
        backgroundColor: "#72e3ad",
        shadowColor: "#000",
        shadowOpacity: 0.1,
        shadowRadius: 6,
        elevation: 4,
    },
    subscriptionTitle: {
        color: "#111827",
        textAlign: "center",
        fontWeight: "700",
        fontSize: 16,
        letterSpacing: 0.3,
    },
    subscriptionSubtitle: {
        color: "#111827",
        textAlign: "center",
        fontSize: 13,
        marginTop: 4,
        opacity: 0.9,
    },

    // === SECTION TITLES ===
    sectionTitle: {
        paddingHorizontal: 16,
        marginTop: 18,
        marginBottom: 6,
        color: "#72e3ad",
        fontSize: 12,
        fontWeight: "700",
        textTransform: "uppercase",
        letterSpacing: 0.5,
    },

    // === SECTION CONTAINER ===
    sectionContainer: {
        backgroundColor: "#1F2937",
        borderRadius: 8,
        marginHorizontal: 16,
        overflow: "hidden",
    },
    listItem: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        paddingHorizontal: 16,
        paddingVertical: 14,
        borderBottomWidth: 1,
        borderBottomColor: "#272C35",
    },
    listItemText: {
        fontSize: 15,
        color: "#E5E7EB",
        fontWeight: "500",
    },
});

export default AccountScreen;
