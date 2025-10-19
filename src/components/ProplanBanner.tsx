import { View, Text, TouchableOpacity, ScrollView, StyleSheet } from "react-native";
import { ChevronRight, User } from "lucide-react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { StatusBar } from "expo-status-bar";
const ProplanBanner = () => {
    return (
        <View style={styles.headerBanner}>
            <Text style={styles.headerText}>Your Kyra Pro trial has expired</Text>
            <TouchableOpacity>
                <Text style={styles.headerButton}>View Plans ➜</Text>
            </TouchableOpacity>
        </View>
    );
};

const styles = StyleSheet.create({
    headerBanner: {
        backgroundColor: "#72e3ad",
        paddingVertical: 12,
        paddingHorizontal: 16,
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
    },
    headerText: {
        color: "#1e2723",
        fontWeight: "500",
    },
    headerButton: {
        color: "#1e2723",
        fontWeight: "600",
    },
});

export default ProplanBanner;
