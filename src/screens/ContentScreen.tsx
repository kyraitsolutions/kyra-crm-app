import React, { useState } from "react";
import {
    View,
    Text,
    TouchableOpacity,
    ScrollView,
    StyleSheet,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { SafeAreaView } from "react-native-safe-area-context";
import ProplanBanner from "../components/ProplanBanner";
import AddButton from "../components/AddButton";

export default function ContentScreen() {
    const [activeTab, setActiveTab] = useState(0);

    const tabs = ["Messages", "Files", "Links"];

    const messageTemplates = [
        {
            title: "Welcome Message",
            content:
                "Hi [Name], welcome to Kyra Leads! We're excited to connect with you.",
        },
        {
            title: "Follow-up",
            content:
                "Hi [Name], just checking in to see if you had a chance to review our proposal.",
        },
        {
            title: "Demo Reminder",
            content:
                "Hey [Name], reminder for your Kyra demo today at 4 PM. Looking forward to it!",
        },
    ];

    const files = [
        { name: "Product Brochure.pdf", size: "2.3 MB" },
        { name: "Pricing Guide.pdf", size: "1.1 MB" },
    ];

    const links = [
        { title: "Kyra Website", url: "https://kyraleads.com" },
        { title: "Help Center", url: "https://help.kyraleads.com" },
    ];

    const renderMessages = () => (
        <ScrollView style={{ flex: 1 }}>
            {messageTemplates.map((msg, index) => (
                <View key={index} style={styles.card}>
                    <View style={styles.cardHeader}>
                        <Ionicons name="chatbubbles-outline" size={20} color="#72e3ad" />
                        <Text style={styles.cardTitle}>{msg.title}</Text>
                    </View>
                    <Text style={styles.cardText}>{msg.content}</Text>

                    <View style={styles.cardActions}>
                        <TouchableOpacity>
                            <Text style={styles.actionBtn}>Edit</Text>
                        </TouchableOpacity>
                        <TouchableOpacity>
                            <Text style={styles.actionBtn}>Send</Text>
                        </TouchableOpacity>
                    </View>
                </View>
            ))}
        </ScrollView>
    );

    const renderFiles = () => (
        <ScrollView>
            {files.map((file, index) => (
                <View key={index} style={styles.card}>
                    <View style={styles.cardHeader}>
                        <Ionicons name="document-text-outline" size={20} color="#72e3ad" />
                        <Text style={styles.cardTitle}>{file.name}</Text>
                    </View>
                    <Text style={styles.cardText}>{file.size}</Text>
                    <View style={styles.cardActions}>
                        <TouchableOpacity>
                            <Text style={styles.actionBtn}>Share</Text>
                        </TouchableOpacity>
                        <TouchableOpacity>
                            <Text style={styles.actionBtn}>Delete</Text>
                        </TouchableOpacity>
                    </View>
                </View>
            ))}
        </ScrollView>
    );

    const renderLinks = () => (
        <ScrollView>
            {links.map((link, index) => (
                <View key={index} style={styles.card}>
                    <View style={styles.cardHeader}>
                        <Ionicons name="link-outline" size={20} color="#72e3ad" />
                        <Text style={styles.cardTitle}>{link.title}</Text>
                    </View>
                    <Text style={styles.cardText}>{link.url}</Text>
                    <View style={styles.cardActions}>
                        <TouchableOpacity>
                            <Text style={styles.actionBtn}>Copy</Text>
                        </TouchableOpacity>
                        <TouchableOpacity>
                            <Text style={styles.actionBtn}>Open</Text>
                        </TouchableOpacity>
                    </View>
                </View>
            ))}
        </ScrollView>
    );

    const renderContent = () => {
        switch (activeTab) {
            case 0:
                return renderMessages();
            case 1:
                return renderFiles();
            case 2:
                return renderLinks();
            default:
                return renderMessages();
        }
    };

    return (
        <SafeAreaView style={styles.container}>
            {/* Header */}
            {/* <View style={styles.header}>
                <Text style={styles.headerTitle}>My Content</Text>
            </View> */}

            <ProplanBanner />
            {/* Tabs */}
            <View style={styles.tabs}>
                {tabs.map((tab, index) => (
                    <TouchableOpacity
                        key={index}
                        onPress={() => setActiveTab(index)}
                        style={[
                            styles.tab,
                            activeTab === index && styles.activeTab,
                        ]}
                    >
                        <Text
                            style={[
                                styles.tabText,
                                activeTab === index && styles.activeTabText,
                            ]}
                        >
                            {tab}
                        </Text>
                    </TouchableOpacity>
                ))}
            </View>

            {/* Content */}
            <View style={{ flex: 1 }}>{renderContent()}</View>

            {/* Floating Add Button */}
            <AddButton />
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#111827",
    },
    header: {
        padding: 16,
        borderBottomWidth: 1,
        borderBottomColor: "#1F2937",
    },
    headerTitle: {
        color: "#F9FAFB",
        fontSize: 18,
        fontWeight: "700",
    },
    tabs: {
        flexDirection: "row",
        justifyContent: "space-around",
        backgroundColor: "#1F2937",
        borderRadius: 10,
        margin: 12,
        paddingVertical: 6,
    },
    tab: {
        flex: 1,
        alignItems: "center",
        paddingVertical: 8,
    },
    activeTab: {
        backgroundColor: "#72e3ad",
        borderRadius: 8,
    },
    tabText: {
        color: "#9CA3AF",
        fontWeight: "600",
        fontSize: 14,
    },
    activeTabText: {
        color: "#111827",
        fontWeight: "700",
    },
    card: {
        backgroundColor: "#1F2937",
        borderRadius: 10,
        marginHorizontal: 12,
        marginVertical: 8,
        padding: 14,
    },
    cardHeader: {
        flexDirection: "row",
        alignItems: "center",
        marginBottom: 6,
    },
    cardTitle: {
        color: "#F9FAFB",
        fontSize: 16,
        fontWeight: "600",
        marginLeft: 8,
    },
    cardText: {
        color: "#9CA3AF",
        fontSize: 13,
        marginBottom: 10,
    },
    cardActions: {
        flexDirection: "row",
        justifyContent: "flex-end",
    },
    actionBtn: {
        color: "#72e3ad",
        fontWeight: "600",
        marginLeft: 20,
        fontSize: 13,
    },
});
