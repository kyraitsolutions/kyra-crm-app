import React, { useState } from "react";
import {
    View,
    Text,
    TextInput,
    TouchableOpacity,
    Image,
    ScrollView,
    StyleSheet,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import Header from "../components/Header";

export default function EditProfileScreen() {

    const navigation = useNavigation();
    const [profile, setProfile] = useState({
        name: "Abhijeet",
        phone: "9528295331",
        whatsapp: "9528295331",
        email: "kyraitsolutions@gmail.com",
        company: "Demo Company",
        country: "India",
    });

    const handleChange = (key: keyof typeof profile, value: string) => {
        setProfile({ ...profile, [key]: value });
    };

    return (
        <SafeAreaView style={styles.container}>
            <ScrollView contentContainerStyle={{ paddingBottom: 50 }}>
                {/* Header */}
                <Header title={"Edit Profile"} />

                {/* Profile Section */}
                <View style={styles.profileSection}>
                    <View style={styles.avatarContainer}>
                        <View style={styles.avatar}>
                            <Text style={styles.avatarInitial}>K</Text>
                        </View>
                        <TouchableOpacity>
                            <Text style={styles.changePhoto}>Change photo</Text>
                        </TouchableOpacity>
                    </View>
                </View>

                {/* Form Fields */}
                <View style={styles.form}>
                    <Text style={styles.label}>NAME</Text>
                    <TextInput
                        style={styles.input}
                        value={profile.name}
                        onChangeText={(text) => handleChange("name", text)}
                        placeholder="Your name"
                        placeholderTextColor="#9CA3AF"
                    />

                    <Text style={styles.label}>PHONE NUMBER</Text>
                    <View style={styles.phoneRow}>
                        <Text style={styles.countryCode}>+91</Text>
                        <TextInput
                            style={[styles.input, { flex: 1 }]}
                            keyboardType="phone-pad"
                            value={profile.phone}
                            onChangeText={(text) => handleChange("phone", text)}
                        />
                    </View>

                    <Text style={styles.label}>WHATSAPP NUMBER</Text>
                    <View style={styles.phoneRow}>
                        <Text style={styles.countryCode}>+91</Text>
                        <TextInput
                            style={[styles.input, { flex: 1 }]}
                            keyboardType="phone-pad"
                            value={profile.whatsapp}
                            onChangeText={(text) => handleChange("whatsapp", text)}
                        />
                    </View>

                    <Text style={styles.label}>EMAIL ADDRESS</Text>
                    <TextInput
                        style={styles.input}
                        value={profile.email}
                        onChangeText={(text) => handleChange("email", text)}
                        placeholder="Email"
                        placeholderTextColor="#9CA3AF"
                    />

                    <Text style={styles.label}>COMPANY NAME</Text>
                    <TextInput
                        style={styles.input}
                        value={profile.company}
                        onChangeText={(text) => handleChange("company", text)}
                        placeholder="Company name"
                        placeholderTextColor="#9CA3AF"
                    />

                    <Text style={styles.label}>COUNTRY</Text>
                    <TouchableOpacity style={styles.countryPicker}>
                        <Text style={styles.countryText}>🇮🇳 {profile.country}</Text>
                        <Ionicons name="chevron-down" size={18} color="#9CA3AF" />
                    </TouchableOpacity>
                </View>

                {/* Save Button */}
                <TouchableOpacity style={styles.saveBtn}>
                    <Ionicons name="save-outline" size={18} color="#111827" />
                    <Text style={styles.saveText}>SAVE</Text>
                </TouchableOpacity>
            </ScrollView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: "#111827" },

    header: {
        flexDirection: "row",
        alignItems: "center",
        padding: 16,
        borderBottomWidth: 1,
        borderBottomColor: "#1F2937",
    },
    headerTitle: {
        color: "#F9FAFB",
        fontSize: 18,
        fontWeight: "700",
        marginLeft: 10,
    },

    profileSection: {
        alignItems: "center",
        marginVertical: 20,
    },
    avatarContainer: { alignItems: "center" },
    avatar: {
        width: 80,
        height: 80,
        borderRadius: 40,
        backgroundColor: "#72e3ad",
        alignItems: "center",
        justifyContent: "center",
    },
    avatarInitial: {
        color: "#111827",
        fontSize: 32,
        fontWeight: "700",
    },
    changePhoto: {
        color: "#72e3ad",
        fontWeight: "600",
        fontSize: 13,
        marginTop: 8,
    },

    form: { paddingHorizontal: 20 },
    label: {
        color: "#9CA3AF",
        fontSize: 12,
        marginTop: 16,
        marginBottom: 6,
        fontWeight: "600",
        textTransform: "uppercase",
    },
    input: {
        backgroundColor: "#1F2937",
        borderRadius: 8,
        padding: 12,
        color: "#F9FAFB",
        fontSize: 14,
    },
    phoneRow: {
        flexDirection: "row",
        alignItems: "center",
        backgroundColor: "#1F2937",
        borderRadius: 8,
    },
    countryCode: {
        color: "#9CA3AF",
        fontWeight: "600",
        paddingHorizontal: 12,
    },

    countryPicker: {
        backgroundColor: "#1F2937",
        borderRadius: 8,
        padding: 12,
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
    },
    countryText: {
        color: "#F9FAFB",
        fontSize: 14,
    },

    saveBtn: {
        flexDirection: "row",
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "#72e3ad",
        marginHorizontal: 20,
        marginTop: 30,
        borderRadius: 8,
        paddingVertical: 14,
    },
    saveText: {
        color: "#111827",
        fontSize: 16,
        fontWeight: "700",
        marginLeft: 6,
    },
});
