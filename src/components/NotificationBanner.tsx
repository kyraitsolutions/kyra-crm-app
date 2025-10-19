// components/NotificationBanner.tsx
import React, { useEffect, useRef } from "react";
import { Animated, Text, StyleSheet, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";

export default function NotificationBanner({
    visible,
    type = "success", // "success" | "error" | "info"
    message = "",
    onHide,
}: any) {
    const slideAnim = useRef(new Animated.Value(-100)).current;

    useEffect(() => {
        if (visible) {
            Animated.spring(slideAnim, {
                toValue: 0,
                useNativeDriver: true,
            }).start();

            const timer = setTimeout(() => {
                hideNotification();
            }, 3000);

            return () => clearTimeout(timer);
        }
    }, [visible]);

    const hideNotification = () => {
        Animated.timing(slideAnim, {
            toValue: -100,
            duration: 2000,
            useNativeDriver: true,
        }).start(() => {
            if (onHide) onHide();
        });
    };

    const getColor = () => {
        switch (type) {
            case "error":
                return "#f87171";
            case "info":
                return "#60a5fa";
            default:
                return "#72e3ad";
        }
    };

    const getIcon = () => {
        switch (type) {
            case "error":
                return "alert-circle-outline";
            case "info":
                return "information-circle-outline";
            default:
                return "checkmark-circle-outline";
        }
    };

    return (
        <Animated.View
            style={[
                styles.banner,
                { transform: [{ translateY: slideAnim }], borderLeftColor: getColor() },
            ]}
        >
            <Ionicons name={getIcon()} size={22} color={getColor()} style={{ marginRight: 8 }} />
            <Text style={styles.text}>{message}</Text>
        </Animated.View>
    );
}

const styles = StyleSheet.create({
    banner: {
        position: "absolute",
        top: 0,
        left: 0,
        right: 0,
        flexDirection: "row",
        alignItems: "center",
        backgroundColor: "#1F2937",
        padding: 14,
        paddingTop: 60,
        borderLeftWidth: 4,
        elevation: 6,
        zIndex: 999,
    },
    text: {
        color: "#F9FAFB",
        fontSize: 14,
        fontWeight: "600",
        flex: 1,
    },
});
