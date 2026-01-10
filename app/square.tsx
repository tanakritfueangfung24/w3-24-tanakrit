// 1. Import ส่วนประกอบต่างๆ จาก Library
import { View, Text, Button, StyleSheet, TextInput } from "react-native";
import { useState } from "react"; // ใช้สำหรับจัดการตัวแปรที่เปลี่ยนแปลงค่าได้บนหน้าจอ
import { useRouter } from "expo-router"; // ใช้สำหรับจัดการระบบนำทาง (เปลี่ยนหน้า)

export default function Square(){
    // --- ส่วนของ State (ตัวแปรภายใน Component) ---
    // width: ตัวแปรเก็บค่าความกว้าง, setWidth: ฟังก์ชันสำหรับเปลี่ยนค่า width (เริ่มต้นเป็น 0)
    const [width, setWidth] = useState(0) 
    
    // length: ตัวแปรเก็บค่าความยาว, setLength: ฟังก์ชันสำหรับเปลี่ยนค่า length (เริ่มต้นเป็น 0)
    const [length, setLength] = useState(0)
    
    // area: ตัวแปรเก็บผลลัพธ์พื้นที่, setArea: ฟังก์ชันสำหรับเปลี่ยนค่า area (เริ่มต้นเป็น 0)
    const [area, setArea] = useState(0)
    
    // สร้างตัวแปร router เพื่อเรียกใช้ฟังก์ชันในการย้ายหน้า
    const router = useRouter()

    // --- ส่วนของ Logic (ฟังก์ชันการทำงาน) ---
    function calSquare(){
        // คำนวณ: เอาค่า width คูณกับ length เก็บไว้ในตัวแปร result
        let result = width * length
        // อัปเดตค่าใน State 'area' เพื่อให้หน้าจอนำไปแสดงผลใหม่
        setArea(result)
    }
    
    // --- ส่วนของ UI (หน้าตาของแอป) ---
    return( 
        <View style={styles.container}>
            {/* แสดงหัวข้อตัวหนา */}
            <Text style={styles.mainTitle}>คำนวณพื้นที่สี่เหลี่ยม</Text>

            {/* แสดงผลลัพธ์แบบ Real-time โดยดึงค่าจากตัวแปร width, length, area มาโชว์ */}
            <Text>กว้าง {width} ซม. ยาว {length} ซม. พื้นที่คือ {area} ตร.ซม.</Text>

            {/* ช่องกรอกความกว้าง */}
            <TextInput 
                style={styles.textInput} 
                placeholder="กรอกความกว้าง"
                value={width.toString()} // แปลงตัวเลขเป็นข้อความเพื่อแสดงในช่อง Input
                onChangeText={(w) => setWidth(Number(w))} // เมื่อพิมพ์ จะแปลงข้อความเป็นตัวเลขแล้วเก็บใน setWidth
            />

            {/* ช่องกรอกความยาว */}
            <TextInput 
                value={length.toString()}
                onChangeText={(l) => setLength(Number(l))} // เมื่อพิมพ์ จะเก็บค่าเข้า setLength
                style={styles.textInput}
                placeholder="กรอกความยาว"
                />

            {/* ปุ่มกดเพื่อสั่งให้ฟังก์ชัน calSquare ทำงาน */}
            <Button title="คำนวณ" onPress={() => calSquare()}/>

            {/* ปุ่มกดเพื่อเปลี่ยนหน้าไปยังเส้นทาง /three */}
            <Button title="ไปหน้า 3" onPress={() => router.navigate('/three')} />
        </View>
    )
}

// --- ส่วนของการตกแต่ง (CSS-like) ---
const styles = StyleSheet.create({
    container:{
        flex: 1,                 // ใช้พื้นที่เต็มหน้าจอ
        backgroundColor:"white", // พื้นหลังสีขาว
        justifyContent: "center", // จัดเนื้อหาให้อยู่กลางหน้าจอ (แนวตั้ง)
        alignItems: "center"     // จัดเนื้อหาให้อยู่กลางหน้าจอ (แนวนอน)
    },
    mainTitle:{
        fontSize:20,             // ขนาดตัวอักษร 20
        fontWeight: "700"        // ความหนาของตัวอักษร
    },
    textInput:{
        borderWidth: 1,          // ความหนาของเส้นขอบ
        width: "80%",            // ความกว้างของช่องกรอก 80% ของหน้าจอ
        borderColor:"green"      // เส้นขอบสีเขียว
    }
})