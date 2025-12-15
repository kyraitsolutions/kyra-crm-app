import React from "react";
import {
    View,
    Text,
    TouchableOpacity,
    StyleSheet,
    Image,
    Alert,
    StatusBar,
} from "react-native";
import { useAppDispatch } from "../hooks";
import { setCredentials } from "../features/auth/authSlice";

export default function LoginScreen() {
    const dispatch = useAppDispatch();

    const handleGoogleLogin = () => {
        const dummyUser = {
            id: "12345",
            name: "Abhijeet Demo",
        };

        dispatch(
            setCredentials({
                token: "dummy_token_abc123",
                user: dummyUser,
            })
        );

        Alert.alert("Login Successful", `Welcome ${dummyUser.name}!`);
    };

    return (
        <View style={styles.container}>
            <StatusBar barStyle="light-content" backgroundColor="#111827" />

            {/* Logo + Title */}
            <View style={styles.header}>
                <Image
                    source={{
                        uri: "https://supabase.com/_next/image?url=%2Fimages%2Flogos%2Fsupabase-logo-wordmark--dark.png&w=256&q=75",
                    }}
                    style={styles.logo}
                    resizeMode="contain"
                />
                <Text style={styles.title}>Welcome to Kyra</Text>
                <Text style={styles.subtitle}>Secure login powered by google</Text>
            </View>

            {/* Google Login Button */}
            <TouchableOpacity style={styles.googleButton} onPress={handleGoogleLogin}>
                <Image
                    source={{
                        uri: "https://upload.wikimedia.org/wikipedia/commons/4/4a/Google_2015_logo.svg",
                    }}
                    style={styles.googleLogo}
                />
                <Text style={styles.googleText}>Continue with Google</Text>
            </TouchableOpacity>

            {/* Divider */}
            <View style={styles.dividerContainer}>
                <View style={styles.dividerLine} />
                <Text style={styles.dividerText}>or</Text>
                <View style={styles.dividerLine} />
            </View>

            {/* Footer */}
            <Text style={styles.footerText}>
                By continuing, you agree to our{" "}
                <Text style={styles.link}>Terms</Text> &{" "}
                <Text style={styles.link}>Privacy Policy</Text>.
            </Text>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#111827",
        alignItems: "center",
        justifyContent: "center",
        paddingHorizontal: 24,
    },

    header: {
        alignItems: "center",
        marginBottom: 50,
    },
    logo: {
        width: 140,
        height: 40,
        marginBottom: 20,
    },
    title: {
        fontSize: 26,
        fontWeight: "700",
        color: "#fff",
    },
    subtitle: {
        color: "#9CA3AF",
        fontSize: 14,
        marginTop: 6,
    },

    googleButton: {
        flexDirection: "row",
        alignItems: "center",
        backgroundColor: "#fff",
        borderRadius: 12,
        paddingVertical: 14,
        paddingHorizontal: 20,
        shadowColor: "#000",
        shadowOpacity: 0.1,
        shadowRadius: 6,
        elevation: 4,
        width: "100%",
        justifyContent: "center",
    },
    googleLogo: {
        width: 22,
        height: 22,
        marginRight: 10,
    },
    googleText: {
        fontSize: 16,
        fontWeight: "600",
        color: "#111827",
    },

    dividerContainer: {
        flexDirection: "row",
        alignItems: "center",
        marginVertical: 30,
        width: "80%",
    },
    dividerLine: {
        flex: 1,
        height: 1,
        backgroundColor: "#374151",
    },
    dividerText: {
        color: "#9CA3AF",
        marginHorizontal: 8,
        fontSize: 12,
    },

    footerText: {
        color: "#9CA3AF",
        fontSize: 12,
        textAlign: "center",
        width: "80%",
    },
    link: {
        color: "#72e3ad",
        fontWeight: "600",
    },
});
