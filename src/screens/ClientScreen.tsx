import React, { useState } from "react";
import {
    View,
    Text,
    TextInput,
    TouchableOpacity,
    ScrollView,
    StyleSheet,
} from "react-native";
import { Ionicons, MaterialIcons } from "@expo/vector-icons";
import { SafeAreaView } from "react-native-safe-area-context";
import ProplanBanner from "../components/ProplanBanner";
import AddButton from "../components/AddButton";

export default function ClientScreen() {
    const tabs = ["All Clients", "Teams", "Groups"];
    const [activeTab, setActiveTab] = useState(0);
    const clients = [
        { name: "Maisie Levy", added: "1 week ago", source: "Webhooks" },
        { name: "Roanna Garrison", added: "1 week ago", source: "Webhooks" },
        { name: "LinkedIn", added: "1 week ago", source: "Webhooks" },
        { name: "Leroy Glass", added: "1 week ago", source: "Webhooks" },
        { name: "Maisie Levy", added: "1 week ago", source: "Webhooks" },
        { name: "Roanna Garrison", added: "1 week ago", source: "Webhooks" },
        { name: "LinkedIn", added: "1 week ago", source: "Webhooks" },
        { name: "Leroy Glass", added: "1 week ago", source: "Webhooks" },
        { name: "Maisie Levy", added: "1 week ago", source: "Webhooks" },
        { name: "Roanna Garrison", added: "1 week ago", source: "Webhooks" },
        { name: "LinkedIn", added: "1 week ago", source: "Webhooks" },
        { name: "Leroy Glass", added: "1 week ago", source: "Webhooks" },
        { name: "Maisie Levy", added: "1 week ago", source: "Webhooks" },
        { name: "Roanna Garrison", added: "1 week ago", source: "Webhooks" },
        { name: "LinkedIn", added: "1 week ago", source: "Webhooks" },
        { name: "Leroy Glass", added: "1 week ago", source: "Webhooks" },
        { name: "Maisie Levy", added: "1 week ago", source: "Webhooks" },
        { name: "Roanna Garrison", added: "1 week ago", source: "Webhooks" },
        { name: "LinkedIn", added: "1 week ago", source: "Webhooks" },
        { name: "Leroy Glass", added: "1 week ago", source: "Webhooks" },
    ];
    const teams: any = [];
    const groups: any = [];

    const handleActiveTab = (id: number) => setActiveTab(id);

    return (
        <SafeAreaView style={styles.container}>
            <ProplanBanner />

            {/* Search & Filter */}
            <View style={styles.searchContainer}>
                <View style={styles.searchBox}>
                    <Ionicons name="search" size={18} color="#9CA3AF" />
                    <TextInput
                        placeholder="Search clients & phone..."
                        placeholderTextColor="#9CA3AF"
                        style={styles.searchInput}
                    />
                </View>
                <TouchableOpacity style={styles.filterBtn}>
                    <Ionicons name="filter" size={22} color="#111827" />
                </TouchableOpacity>
            </View>

            {/* Tabs */}
            <View style={styles.tabs}>
                {tabs.map((item, index) => (
                    <TouchableOpacity key={index} onPress={() => handleActiveTab(index)}>
                        <Text
                            style={[
                                styles.tab,
                                activeTab === index && styles.activeTab,
                            ]}
                        >
                            {item}
                        </Text>
                    </TouchableOpacity>
                ))}
            </View>

            {/* Progress bar */}
            <View style={styles.progressContainer}>
                <Text style={styles.progressText}>GET STARTED: 6 Steps Left</Text>
                <View style={styles.progressBar}>
                    <View style={styles.progressFill}></View>
                </View>
            </View>

            {/* Sorting Info */}
            <Text style={styles.sortText}>Sorting by date added (newest first)</Text>

            {/* Client List */}
            <ScrollView style={{ marginTop: 8 }}>
                {activeTab === 0 &&
                    (clients && clients.length > 0 ? (
                        clients.map((client, index) => (
                            <View key={index} style={styles.card}>
                                <View style={styles.iconBox}>
                                    <MaterialIcons name="star" size={22} color="#fff" />
                                </View>
                                <View style={{ flex: 1 }}>
                                    <Text style={styles.status}>Uncontacted</Text>
                                    <Text style={styles.clientName}>{client.name}</Text>
                                    <Text style={styles.clientDetails}>
                                        Lead via {client.source} • Added {client.added}
                                    </Text>
                                </View>
                            </View>
                        ))
                    ) : (
                        <View style={styles.noData}>
                            <Text style={styles.noDataText}>No data found</Text>
                        </View>
                    ))}

                {activeTab === 1 &&
                    (teams && teams.length > 0 ? (
                        teams.map((team: any, index: any) => (
                            <View key={index} style={styles.card}>
                                <View style={styles.iconBox}>
                                    <MaterialIcons name="star" size={22} color="#fff" />
                                </View>
                                <View style={{ flex: 1 }}>
                                    <Text style={styles.status}>Uncontacted</Text>
                                    <Text style={styles.clientName}>{team.name}</Text>
                                    <Text style={styles.clientDetails}>
                                        Lead via {team.source} • Added {team.added}
                                    </Text>
                                </View>
                            </View>
                        ))
                    ) : (
                        <View style={styles.noData}>
                            <Text style={styles.noDataText}>No data found</Text>
                        </View>
                    ))}

                {activeTab === 2 &&
                    (groups && groups.length > 0 ? (
                        groups.map((group: any, index: any) => (
                            <View key={index} style={styles.card}>
                                <View style={styles.iconBox}>
                                    <MaterialIcons name="star" size={22} color="#fff" />
                                </View>
                                <View style={{ flex: 1 }}>
                                    <Text style={styles.status}>Uncontacted</Text>
                                    <Text style={styles.clientName}>{group.name}</Text>
                                    <Text style={styles.clientDetails}>
                                        Lead via {group.source} • Added {group.added}
                                    </Text>
                                </View>
                            </View>
                        ))
                    ) : (
                        <View style={styles.noData}>
                            <Text style={styles.noDataText}>No data found</Text>
                        </View>
                    ))}
            </ScrollView>

            {/* Floating Button */}
            <AddButton />
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: "#111827" },

    searchContainer: {
        flexDirection: "row",
        alignItems: "center",
        margin: 16,
    },
    searchBox: {
        flex: 1,
        flexDirection: "row",
        alignItems: "center",
        backgroundColor: "#1F2937",
        borderRadius: 10,
        paddingHorizontal: 14,
        paddingVertical: 8,
    },
    searchInput: {
        flex: 1,
        marginLeft: 6,
        fontSize: 14,
        color: "#F3F4F6",
    },
    filterBtn: {
        marginLeft: 10,
        backgroundColor: "#72e3ad",
        padding: 10,
        borderRadius: 10,
    },

    tabs: {
        flexDirection: "row",
        justifyContent: "space-around",
        borderBottomWidth: 1,
        borderBottomColor: "#374151",
        paddingVertical: 8,
    },
    tab: {
        fontSize: 14,
        color: "#9CA3AF",
        paddingVertical: 4,
        textAlign: "center",
    },
    activeTab: {
        color: "#72e3ad",
        fontWeight: "700",
        borderBottomWidth: 2,
        borderBottomColor: "#72e3ad",
    },

    progressContainer: {
        backgroundColor: "#1F2937",
        margin: 16,
        borderRadius: 10,
        padding: 12,
    },
    progressText: { fontWeight: "600", color: "#72e3ad", marginBottom: 5 },
    progressBar: {
        backgroundColor: "#374151",
        height: 6,
        borderRadius: 4,
    },
    progressFill: {
        width: "30%",
        height: "100%",
        backgroundColor: "#72e3ad",
        borderRadius: 4,
    },

    sortText: {
        fontSize: 13,
        fontWeight: "500",
        color: "#9CA3AF",
        paddingHorizontal: 16,
        marginTop: 4,
        paddingBottom: 8,
        borderBottomWidth: 1,
        borderBottomColor: "#1F2937",
    },

    card: {
        flexDirection: "row",
        alignItems: "center",
        padding: 16,
        borderBottomWidth: 1,
        borderBottomColor: "#1F2937",
    },
    iconBox: {
        backgroundColor: "#72e3ad",
        width: 40,
        height: 40,
        borderRadius: 10,
        alignItems: "center",
        justifyContent: "center",
        marginRight: 10,
    },
    status: {
        color: "#A78BFA",
        fontWeight: "600",
        fontSize: 12,
    },
    clientName: {
        fontSize: 16,
        fontWeight: "700",
        color: "#F9FAFB",
    },
    clientDetails: {
        fontSize: 12,
        color: "#9CA3AF",
        marginTop: 2,
    },

    noData: {
        padding: 20,
        alignItems: "center",
    },
    noDataText: {
        color: "#9CA3AF",
        fontSize: 14,
    },
});
