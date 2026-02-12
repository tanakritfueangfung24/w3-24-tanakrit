import { View, Text, TextInput, TouchableOpacity, StyleSheet, KeyboardAvoidingView, Platform } from "react-native";
import { useState } from "react";
import { useRouter } from "expo-router";

export default function Parallelogram() {
    const [width, setWidth] = useState(""); 
    const [length, setLength] = useState("");
    const [area, setArea] = useState(0);
    const [perimeter, setPerimeter] = useState(0);
    const router = useRouter();

    const calculate = () => {
        const w = Number(width) || 0;
        const l = Number(length) || 0;
        setArea(w * l);
        setPerimeter(2 * (w + l));
    };

    return (
        <KeyboardAvoidingView 
            behavior={Platform.OS === "ios" ? "padding" : "height"}
            style={styles.container}
        >
            <View style={styles.card}>
                <Text style={styles.title}>สี่เหลี่ยมด้านขนาน</Text>
                
                {/* ส่วนแสดงผล: ใช้สีเขียวอ่อนแยกส่วนชัดเจน */}
                <View style={styles.resultRow}>
                    <Text style={styles.resultText}>พื้นที่: {area}</Text>
                    <Text style={styles.resultText}>รอบรูป: {perimeter}</Text>
                </View>

                {/* Input: ใช้ชื่อ Label ที่เข้าใจง่าย */}
                <Text style={styles.label}>ฐาน (Base):</Text>
                <TextInput 
                    style={styles.input} 
                    keyboardType="numeric"
                    onChangeText={setWidth}
                />

                <Text style={styles.label}>สูง/ด้านข้าง (Height/Side):</Text>
                <TextInput 
                    style={styles.input}
                    keyboardType="numeric"
                    onChangeText={setLength}
                />

                <TouchableOpacity style={styles.btnMain} onPress={calculate}>
                    <Text style={styles.btnText}>คำนวณ</Text>
                </TouchableOpacity>

                <TouchableOpacity onPress={() => router.back()}>
                    <Text style={styles.btnBack}>{'<'} กลับ</Text>
                </TouchableOpacity>
            </View>
        </KeyboardAvoidingView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#F0F2F5", // สีเทาอ่อนแบบ Facebook ดูสบายตา
        justifyContent: "center",
        padding: 20,
    },
    card: {
        backgroundColor: "white",
        padding: 30,
        borderRadius: 20,
        // ลดเหลือแค่เงาพื้นฐาน หรือไม่ต้องใส่เลยก็ได้เพื่อให้อธิบายง่าย
        borderWidth: 1,
        borderColor: "#eee",
    },
    title: {
        fontSize: 24,
        fontWeight: "bold",
        textAlign: "center",
        marginBottom: 20,
        color: "#2C3E50",
    },
    resultRow: {
        flexDirection: "row",
        justifyContent: "space-around",
        backgroundColor: "#E8F5E9",
        padding: 15,
        borderRadius: 10,
        marginBottom: 20,
    },
    resultText: {
        fontSize: 16,
        fontWeight: "bold",
        color: "#2E7D32",
    },
    label: {
        fontSize: 14,
        marginBottom: 5,
        color: "#555",
    },
    input: {
        backgroundColor: "#F9F9F9",
        borderWidth: 1,
        borderColor: "#DDD",
        borderRadius: 10,
        padding: 12,
        marginBottom: 15,
        fontSize: 18,
    },
    btnMain: {
        backgroundColor: "#27AE60",
        padding: 15,
        borderRadius: 10,
        alignItems: "center",
        marginTop: 10,
    },
    btnText: {
        color: "white",
        fontSize: 18,
        fontWeight: "bold",
    },
    btnBack: {
        textAlign: "center",
        marginTop: 15,
        color: "#7F8C8D",
    }
});