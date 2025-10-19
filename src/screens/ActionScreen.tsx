import React from "react";
import { View, Text, TouchableOpacity, ScrollView, StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";

export default function ActionScreen() {
    const todayTasks = [
        { type: "Meeting", title: "Client Pitch with Abhijeet", time: "4:00 PM", status: "upcoming" },
        { type: "Follow-up", title: "Call with Roanna Garrison", time: "6:00 PM", status: "pending" },
    ];

    const pendingTasks = [
        { type: "Follow-up", title: "Email follow-up with Maisie Levy", date: "Oct 16", status: "pending" },
    ];

    const overdueTasks = [
        { type: "Meeting", title: "Demo with Leroy Glass", date: "Oct 14", status: "overdue" },
    ];

    const pastMeetings = [
        { type: "Meeting", title: "Webhooks integration review", date: "Oct 17", status: "completed" },
    ];

    const renderTaskCard = (task, index) => (
        <View key={index} style={styles.taskCard}>
            <View style={styles.iconBox}>
                <Ionicons
                    name={
                        task.type === "Meeting"
                            ? "calendar-outline"
                            : task.type === "Follow-up"
                                ? "call-outline"
                                : "checkmark-done-outline"
                    }
                    size={22}
                    color="#72e3ad"
                />
            </View>
            <View style={{ flex: 1 }}>
                <Text style={styles.taskTitle}>{task.title}</Text>
                {task.time && <Text style={styles.taskSubText}>{task.time}</Text>}
                {task.date && <Text style={styles.taskSubText}>{task.date}</Text>}
            </View>
            <Text
                style={[
                    styles.taskStatus,
                    task.status === "overdue" && { color: "#f87171" },
                    task.status === "pending" && { color: "#facc15" },
                    task.status === "completed" && { color: "#72e3ad" },
                ]}
            >
                {task.status.charAt(0).toUpperCase() + task.status.slice(1)}
            </Text>
        </View>
    );

    return (
        <SafeAreaView style={styles.container}>
            {/* Header */}
            <View style={styles.header}>
                <Text style={styles.headerTitle}>Your Actions</Text>
            </View>

            <ScrollView showsVerticalScrollIndicator={false}>
                {/* Today’s Tasks */}
                <Text style={styles.sectionTitle}>Today's Tasks</Text>
                {todayTasks.length > 0 ? (
                    todayTasks.map(renderTaskCard)
                ) : (
                    <Text style={styles.emptyText}>No tasks for today 🎉</Text>
                )}

                {/* Pending Follow-ups */}
                <Text style={styles.sectionTitle}>Pending Follow-ups</Text>
                {pendingTasks.length > 0 ? (
                    pendingTasks.map(renderTaskCard)
                ) : (
                    <Text style={styles.emptyText}>No pending follow-ups</Text>
                )}

                {/* Overdue Tasks */}
                <Text style={styles.sectionTitle}>Overdue Tasks</Text>
                {overdueTasks.length > 0 ? (
                    overdueTasks.map(renderTaskCard)
                ) : (
                    <Text style={styles.emptyText}>No overdue tasks</Text>
                )}

                {/* Past Meetings */}
                <Text style={styles.sectionTitle}>Past Meetings</Text>
                {pastMeetings.length > 0 ? (
                    pastMeetings.map(renderTaskCard)
                ) : (
                    <Text style={styles.emptyText}>No past meetings</Text>
                )}
            </ScrollView>

            {/* Floating Add Button */}
            <TouchableOpacity style={styles.fab}>
                <Ionicons name="add" size={30} color="#111827" />
            </TouchableOpacity>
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
        backgroundColor: "#111827",
    },
    headerTitle: {
        color: "#F9FAFB",
        fontSize: 18,
        fontWeight: "700",
    },
    sectionTitle: {
        color: "#F9FAFB",
        fontSize: 16,
        fontWeight: "700",
        marginHorizontal: 16,
        marginTop: 20,
        marginBottom: 10,
    },
    taskCard: {
        flexDirection: "row",
        alignItems: "center",
        backgroundColor: "#1F2937",
        marginHorizontal: 16,
        marginBottom: 10,
        padding: 14,
        borderRadius: 10,
    },
    iconBox: {
        width: 40,
        height: 40,
        borderRadius: 8,
        backgroundColor: "rgba(114, 227, 173, 0.1)",
        alignItems: "center",
        justifyContent: "center",
        marginRight: 12,
    },
    taskTitle: {
        color: "#F9FAFB",
        fontSize: 15,
        fontWeight: "600",
    },
    taskSubText: {
        color: "#9CA3AF",
        fontSize: 13,
        marginTop: 2,
    },
    taskStatus: {
        fontWeight: "700",
        fontSize: 13,
        color: "#72e3ad",
    },
    emptyText: {
        color: "#9CA3AF",
        textAlign: "center",
        marginVertical: 10,
        fontSize: 13,
    },
    fab: {
        position: "absolute",
        bottom: 20,
        right: 20,
        backgroundColor: "#72e3ad",
        width: 60,
        height: 60,
        borderRadius: 30,
        alignItems: "center",
        justifyContent: "center",
        elevation: 6,
    },
});
