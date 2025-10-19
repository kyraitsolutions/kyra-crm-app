import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import React from 'react';
import { StyleSheet, TouchableOpacity, View } from 'react-native';

const AddButton = ({ link }: any) => {
    const navigation = useNavigation();
    return (
        <TouchableOpacity style={styles.fab} onPress={() => navigation.navigate(link)}>
            <Ionicons name="add" size={30} color="#111827" />
        </TouchableOpacity>
    );
}

const styles = StyleSheet.create({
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
        elevation: 5,
    },
})

export default AddButton;
