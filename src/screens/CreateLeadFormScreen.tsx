import React, { useState } from "react";
import {
    View,
    Text,
    TextInput,
    TouchableOpacity,
    ScrollView,
    StyleSheet,
    Switch,
    Image,
    Alert,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import Header from "../components/Header";
import { useNavigation } from "@react-navigation/native";

export default function CreateLeadFormScreen() {
    const navigation = useNavigation();
    const [formTitle, setFormTitle] = useState("");
    const [description, setDescription] = useState("");
    const [showName, setShowName] = useState(true);
    const [showPhone, setShowPhone] = useState(true);
    const [showEmail, setShowEmail] = useState(false);
    const [showComments, setShowComments] = useState(false);

    const [successMessage, setSuccessMessage] = useState(
        "Thanks for your interest! We’ll contact you shortly to follow up on your inquiry."
    );

    const [formName, setFormName] = useState("");
    const data = [
        {
            name: "Name",
            show: showName,
            setShow: setShowName,
            required: true,
            setRequired: () => { }, // Always required (cannot disable)
        },
        {
            name: "Phone Number",
            show: showPhone,
            setShow: setShowPhone,
            required: true,
            setRequired: () => { }, // Always required (cannot disable)
        },
        {
            name: "Email Address",
            show: showEmail,
            setShow: setShowEmail,
            required: false,
            setRequired: () => { },
        },
        {
            name: "Comments",
            show: showComments,
            setShow: setShowComments,
            required: false,
            setRequired: () => { },
        },
    ]

    const handleFormSubmit = () => {
        Alert.alert(
            "Form Created Successful",
            undefined,
            [{ text: "OK", onPress: () => navigation.goBack() }],
            { cancelable: false }
        );
    };
    return (
        <SafeAreaView style={styles.container}>
            <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 40 }}>
                {/* Header */}
                <Header title="Edit Lead Form" />

                {/* Title */}
                <View style={styles.fieldContainer}>
                    <Text style={styles.label}>Title*</Text>

                </View>
                <View style={styles.inputFieldContainer}>
                    <TextInput
                        style={styles.input}
                        value={formTitle}
                        onChangeText={setFormTitle}
                        placeholder="Enter form title"
                        placeholderTextColor="#6B7280"
                    />
                </View>

                {/* Description */}
                <View style={styles.fieldContainer}>
                    <Text style={styles.label}>Description</Text>

                </View>
                <View style={styles.inputFieldContainer}>
                    <TextInput
                        style={[styles.input, { height: 120, textAlignVertical: "top" }]}
                        multiline
                        value={description}
                        onChangeText={setDescription}
                        placeholder="e.g. Viewings open from 9am–6pm every day. Please enter your details to book an appointment."
                        placeholderTextColor="#6B7280"
                    />

                </View>

                {/* Header Image */}
                <View style={styles.fieldContainer}>
                    <Text style={styles.label}>Header Image</Text>

                </View>
                <View style={styles.inputFieldContainer}>
                    <TouchableOpacity style={styles.imageUpload}>
                        <Ionicons name="image-outline" size={32} color="#72e3ad" />
                        <Text style={styles.imageUploadText}>Upload header image</Text>
                    </TouchableOpacity>
                </View>

                {/* Form Fields */}
                <View style={styles.fieldContainer}>
                    <Text style={styles.label}>Form Fields</Text>
                    <Text style={styles.subLabel}>
                        Customise which fields to show on your form, and whether or not they’re required.
                    </Text>
                </View>

                <View style={styles.inputFieldContainer}>
                    <View style={styles.toogleLable}>
                        <Text style={styles.toogleText}>Show?</Text>
                        <Text style={styles.toogleText}>Required?</Text>
                    </View>
                    {data.map((item, index) => (
                        <View key={index} style={styles.switchRow}>
                            {/* Field Name */}
                            <Text style={styles.switchLabel}>{item.name}</Text>

                            <View style={styles.toggleGroup}>
                                {/* Show Switch */}
                                <View style={styles.toggleItem}>
                                    <Switch
                                        trackColor={{ false: "#374151", true: "#72e3ad" }}
                                        thumbColor="#fff"
                                        value={item.show}
                                        onValueChange={item.setShow}
                                    />
                                </View>

                                {/* Required Checkbox */}
                                <TouchableOpacity
                                    onPress={() => item.setRequired(!item.required)}
                                    disabled={item.name === "Name" || item.name === "Phone Number"}
                                    style={{ marginLeft: 12 }}
                                >
                                    <Ionicons
                                        name={item.required ? "checkbox-outline" : "square-outline"}
                                        size={22}
                                        color={item.required ? "#72e3ad" : "#9CA3AF"}
                                    />
                                </TouchableOpacity>
                            </View>
                        </View>
                    ))}
                </View>


                {/* Success Message */}
                <View style={styles.fieldContainer}>
                    <Text style={styles.label}>Success Message</Text>
                </View>
                <View style={styles.inputFieldContainer}>
                    <TextInput
                        style={[styles.input, { height: 120, textAlignVertical: "top" }]}
                        multiline
                        value={successMessage}
                        onChangeText={setSuccessMessage}
                    />
                </View>

                {/* Success CTA */}
                <TouchableOpacity style={styles.ctaButton}>
                    <Ionicons name="add-circle-outline" size={20} color="#72e3ad" />
                    <Text style={styles.ctaText}>Add Success CTA Button</Text>
                </TouchableOpacity>

                {/* Form Name */}
                <View style={styles.fieldContainer}>
                    <Text style={styles.label}>Form Name*</Text>

                </View>
                <View style={styles.inputFieldContainer}>
                    <TextInput
                        style={styles.input}
                        value={formName}
                        onChangeText={setFormName}
                        placeholder="Internal form name"
                        placeholderTextColor="#6B7280"
                    />
                </View>

                {/* Save Button */}
                <TouchableOpacity style={styles.saveButton} onPress={() => handleFormSubmit()}>
                    <Text style={styles.saveText}>SAVE</Text>
                </TouchableOpacity>
            </ScrollView>
        </SafeAreaView >
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: "#111827" },

    fieldContainer: { marginHorizontal: 16, marginTop: 20 },
    inputFieldContainer: {
        marginTop: 10,
        paddingHorizontal: 16,
        backgroundColor: "#1F2937",
    },
    label: { color: "#F9FAFB", fontSize: 14, fontWeight: "600", marginBottom: 6 },
    subLabel: { color: "#9CA3AF", fontSize: 12, marginBottom: 10 },

    input: {
        backgroundColor: "#1F2937",
        borderRadius: 8,
        color: "#F9FAFB",
        paddingVertical: 16,
        fontSize: 16,
    },

    imageUpload: {
        // borderWidth: 1,
        // borderColor: "#72e3ad",
        height: 200,
        alignItems: "center",
        justifyContent: "center",
        // marginTop: 10,
        marginVertical: 16,
        backgroundColor: "#111827",
        elevation: .5
    },
    imageUploadText: {
        color: "#9CA3AF",
        marginTop: 8,
        fontSize: 13,
    },
    toogleLable: {
        marginTop: 16,
        marginBottom: 10,
        flex: 1,
        flexDirection: "row",
        alignSelf: "flex-end",
        gap: 18,
        marginHorizontal: 2,
    },
    toogleText: {
        fontSize: 13,
        color: "white"
    },
    switchRow: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        paddingVertical: 8,
        // marginTop: 8,
        elevation: .5
    },
    switchLabel: {
        color: "#F9FAFB",
        fontSize: 14,
        fontWeight: "500",
    },

    toggleGroup: {
        marginHorizontal: 16,
        flexDirection: "row",
        alignItems: "center",
    },
    toggleItem: {
        marginHorizontal: 16,
        justifyContent: "center",
    },


    ctaButton: {
        flexDirection: "row",
        alignItems: "center",
        marginHorizontal: 16,
        marginTop: 16,
    },
    ctaText: {
        color: "#72e3ad",
        fontSize: 14,
        fontWeight: "600",
        marginLeft: 6,
    },

    dropdown: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        backgroundColor: "#1F2937",
        borderRadius: 8,
        padding: 12,
        marginTop: 6,
    },
    dropdownText: {
        color: "#9CA3AF",
        fontSize: 14,
    },

    saveButton: {
        backgroundColor: "#72e3ad",
        marginHorizontal: 16,
        marginTop: 30,
        paddingVertical: 14,
        alignItems: "center",
    },
    saveText: {
        color: "#111827",
        fontSize: 15,
        fontWeight: "700",
    },
});
