// 1. นำเข้าส่วนประกอบที่จำเป็น (มีการเพิ่ม TouchableOpacity และ KeyboardAvoidingView)
import { View, Text, Button, StyleSheet, TextInput, TouchableOpacity, KeyboardAvoidingView, Platform } from "react-native";
import { useState } from "react";
import { useRouter } from "expo-router";
import { StatusBar } from "expo-status-bar"; // ใช้จัดการแถบสถานะด้านบนของมือถือ (แบตเตอรี่, เวลา)

export default function Parallelogram() {
    // กำหนด State สำหรับเก็บค่า กว้าง, ยาว (เริ่มต้นเป็นค่าว่าง "" เพื่อให้ช่อง Input ดูสะอาด)
    const [width, setWidth] = useState(""); 
    const [length, setLength] = useState("");
    
    // State สำหรับเก็บผลลัพธ์ พื้นที่ และ เส้นรอบรูป
    const [area, setArea] = useState(0);
    const [perimeter, setPerimeter] = useState(0);
    
    const router = useRouter();

    // ฟังก์ชันคำนวณ
    function calculate() {
        // แปลงข้อความจาก Input เป็นตัวเลข ถ้าไม่ใช่ตัวเลขให้เป็น 0
        const w = Number(width) || 0;
        const l = Number(length) || 0;
        
        // คำนวณพื้นที่ (กว้าง * ยาว)
        setArea(w * l);
        // คำนวณเส้นรอบรูป (2 * (กว้าง + ยาว))
        setPerimeter(2 * (w + l));
    }

    return (
        // KeyboardAvoidingView: ช่วยดันหน้าจอขึ้นเมื่อคีย์บอร์ดปรากฏขึ้นมา (ป้องกันคีย์บอร์ดบังช่องกรอก)
        <KeyboardAvoidingView 
            behavior={Platform.OS === "ios" ? "padding" : "height"}
            style={styles.container}
        >
            {/* ปรับสีไอคอนบนแถบสถานะเป็นสีเข้ม */}
            <StatusBar style="dark" />
            
            {/* ส่วนของแผ่นการ์ดสีขาวที่ลอยอยู่กลางหน้าจอ */}
            <View style={styles.card}>
                <Text style={styles.mainTitle}>📐 คำนวณสี่เหลี่ยมด้านขนาน</Text>
                
                {/* ส่วนแสดงผลตัวเลข (Area & Perimeter) แบ่งเป็น 2 คอลัมน์ */}
                <View style={styles.displayRow}>
                    <View style={styles.displayItem}>
                        <Text style={styles.displayText}>{area || 0}</Text>
                        <Text style={styles.displayLabel}>พื้นที่ (ตร.ซม.)</Text>
                    </View>
                    <View style={[styles.displayItem, styles.borderLeft]}>
                        <Text style={styles.displayText}>{perimeter || 0}</Text>
                        <Text style={styles.displayLabel}>เส้นรอบรูป (ซม.)</Text>
                    </View>
                </View>

                {/* ช่องกรอกความกว้าง */}
                <View style={styles.inputGroup}>
                    <Text style={styles.inputLabel}>ความกว้าง (ด้าน a)</Text>
                    <TextInput 
                        style={styles.textInput} 
                        placeholder="0.00"
                        keyboardType="decimal-pad" // โชว์คีย์บอร์ดตัวเลขแบบมีจุดทศนิยม
                        value={width}
                        onChangeText={setWidth}
                    />
                </View>

                {/* ช่องกรอกความยาว */}
                <View style={styles.inputGroup}>
                    <Text style={styles.inputLabel}>ความยาว (ด้าน b)</Text>
                    <TextInput 
                        style={styles.textInput}
                        placeholder="0.00"
                        keyboardType="decimal-pad"
                        value={length}
                        onChangeText={setLength}
                    />
                </View>

                {/* TouchableOpacity: ปุ่มกดแบบกำหนดเอง (แทนที่ Button ปกติเพื่อให้แต่งสี/ทรงได้ง่าย) */}
                <TouchableOpacity style={styles.calcButton} onPress={calculate}>
                    <Text style={styles.calcButtonText}>คำนวณตอนนี้</Text>
                </TouchableOpacity>

                {/* ปุ่มกดย้อนกลับหน้าแรก */}
                <TouchableOpacity style={styles.backButton} onPress={() => router.navigate('/')}>
                    <Text style={styles.backButtonText}>กลับหน้าแรก</Text>
                </TouchableOpacity>
            </View>
        </KeyboardAvoidingView>
    );
}

const styles = StyleSheet.create({
    // ส่วนควบคุมพื้นหลังหลักของหน้าจอ
    container: {
        flex: 1,                // ให้จองพื้นที่เต็มหน้าจอ
        backgroundColor: "#E8F5E9", // สีพื้นหลังเขียวอ่อนแบบพาสเทล
        justifyContent: "center", // จัดเนื้อหาให้อยู่กึ่งกลางหน้าจอในแนวตั้ง
        alignItems: "center",     // จัดเนื้อหาให้อยู่กึ่งกลางหน้าจอในแนวนอน
        padding: 20             // เว้นระยะห่างจากขอบจอเข้ามาด้านในทุกด้าน 20 หน่วย
    },
    // ส่วนควบคุมกล่องสีขาว (Card) ที่หุ้มเนื้อหาคำนวณ
    card: {
        backgroundColor: "white", // พื้นหลังกล่องเป็นสีขาว
        width: "100%",            // ความกว้างเต็มพื้นที่ (หักลบ padding ของ container)
        borderRadius: 25,         // ทำให้มุมกล่องโค้งมน 25 หน่วย
        padding: 25,              // เว้นระยะห่างภายในกล่อง ไม่ให้เนื้อหาชิดขอบ
        elevation: 10,            // เพิ่มเงาให้กล่องดูมีมิติ (สำหรับระบบ Android)
        shadowColor: "#000",      // กำหนดเงาสีดำ (สำหรับระบบ iOS)
        shadowOffset: { width: 0, height: 5 }, // กำหนดทิศทางเงา (เยื้องลงมาด้านล่าง 5 หน่วย)
        shadowOpacity: 0.1,       // กำหนดความโปร่งแสงของเงา (10%)
        shadowRadius: 10,         // กำหนดความฟุ้งกระจายของเงา
    },
    // ส่วนหัวข้อหลัก
    mainTitle: {
        fontSize: 22,             // ขนาดตัวอักษร 22
        fontWeight: "800",        // ความหนาของตัวอักษร (หนามาก)
        marginBottom: 25,         // เว้นระยะห่างด้านล่าง 25 หน่วย ก่อนถึงส่วนถัดไป
        color: "#2E7D32",         // ตัวอักษรสีเขียวเข้ม
        textAlign: "center"       // จัดตัวอักษรให้อยู่กึ่งกลาง
    },
    // แถวแสดงผลลัพธ์ (พื้นที่ และ เส้นรอบรูป)
    displayRow: {
        flexDirection: "row",     // จัดวางเนื้อหาในแถวตามแนวนอน
        backgroundColor: "#F1F8E9", // พื้นหลังแถวเป็นสีเขียวอ่อนมาก
        borderRadius: 15,         // ทำมุมโค้งมน 15 หน่วย
        padding: 15,              // เว้นพื้นที่ภายในแถว
        marginBottom: 25,         // เว้นระยะห่างด้านล่างก่อนถึงช่องกรอกข้อมูล
    },
    // ไอเทมแต่ละตัวในแถวแสดงผล
    displayItem: {
        flex: 1,                  // แบ่งพื้นที่ให้ไอเทมเท่าๆ กัน (ซ้าย-ขวา คนละ 50%)
        alignItems: "center",     // จัดเนื้อหาในไอเทมให้อยู่กึ่งกลาง
    },
    // เส้นคั่นตรงกลางระหว่าง พื้นที่ และ เส้นรอบรูป
    borderLeft: {
        borderLeftWidth: 1,       // สร้างเส้นขอบด้านซ้ายหนา 1 หน่วย
        borderLeftColor: "#C8E6C9", // เส้นขอบสีเขียวจางๆ
    },
    // ตัวเลขผลลัพธ์ที่คำนวณได้
    displayText: {
        fontSize: 24,             // ขนาดตัวเลข 24
        fontWeight: "bold",       // ตัวเลขหนา
        color: "#1B5E20"          // ตัวเลขสีเขียวเข้มจัด
    },
    // ข้อความอธิบายใต้ตัวเลขผลลัพธ์
    displayLabel: {
        fontSize: 12,             // ขนาดตัวอักษร 12
        color: "#666",            // ตัวอักษรสีเทา
        marginTop: 4              // เว้นระยะห่างจากตัวเลขด้านบนเล็กน้อย
    },
    // กลุ่มของช่องกรอกข้อมูล (Label + Input)
    inputGroup: {
        marginBottom: 15,         // เว้นระยะห่างระหว่างแต่ละช่องกรอก 15 หน่วย
        width: "100%"             // ให้กว้างเต็มพื้นที่การ์ด
    },
    // ข้อความหัวเรื่องเหนือช่องกรอก
    inputLabel: {
        fontSize: 14,             // ขนาดตัวอักษร 14
        fontWeight: "600",        // ตัวหนาระดับปานกลาง
        color: "#444",            // ตัวอักษรสีเทาเข้ม
        marginBottom: 6,          // เว้นระยะห่างก่อนถึงช่อง Input
        marginLeft: 4             // ขยับข้อความไปทางขวาเล็กน้อยเพื่อให้ดูสวยงาม
    },
    // สไตล์ของช่องกรอกข้อมูล (TextInput)
    textInput: {
        backgroundColor: "#FAFAFA", // พื้นหลังช่องกรอกสีเทาเกือบขาว
        borderWidth: 1.5,          // ความหนาของเส้นขอบช่องกรอก
        borderColor: "#E0E0E0",    // เส้นขอบสีเทาอ่อน
        borderRadius: 12,         // มุมช่องกรอกโค้งมน 12 หน่วย
        padding: 12,              // เว้นพื้นที่พิมพ์ด้านในไม่ให้ชิดขอบ
        fontSize: 18,              // ขนาดตัวอักษรที่ผู้ใช้พิมพ์
        color: "#333"              // สีตัวอักษรที่พิมพ์เป็นสีดำหม่น
    },
    // ปุ่มกดคำนวณ
    calcButton: {
        backgroundColor: "#2E7D32", // ปุ่มสีเขียวเข้ม
        paddingVertical: 15,       // ความสูงของปุ่ม (ระยะห่างแนวตั้งด้านใน)
        borderRadius: 12,         // มุมปุ่มโค้งมน 12 หน่วย
        alignItems: "center",      // จัดข้อความปุ่มให้อยู่กึ่งกลาง
        marginTop: 10,            // เว้นระยะห่างจากช่องกรอกด้านบน
    },
    // ข้อความบนปุ่มคำนวณ
    calcButtonText: {
        color: "white",            // ตัวอักษรสีขาว
        fontSize: 18,              // ขนาดตัวอักษร 18
        fontWeight: "bold"         // ตัวหนังสือหนา
    },
    // ส่วนปุ่มย้อนกลับ
    backButton: {
        marginTop: 15,            // เว้นระยะห่างด้านบน 15 หน่วย
        alignItems: "center"       // จัดปุ่มให้อยู่กึ่งกลาง
    },
    // ข้อความบนปุ่มย้อนกลับ
    backButtonText: {
        color: "#757575",          // ตัวอักษรสีเทา
        fontSize: 14,              // ขนาดตัวอักษร 14
        textDecorationLine: "underline" // ขีดเส้นใต้ข้อความเพื่อให้ดูเหมือนลิงก์
    }
});