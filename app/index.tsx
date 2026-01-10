// 1. นำเข้า Component พื้นฐานจาก react-native และเครื่องมือจัดการเส้นทางจาก expo-router
import { View, Text, Button, StyleSheet } from "react-native";
import { useRouter } from "expo-router";

export default function App(){

    // 2. เรียกใช้งาน Hook ของ Router เพื่อใช้สำหรับคำสั่งเปลี่ยนหน้าจอ
    const router = useRouter()
    
    return(
        // 3. View: ทำหน้าที่เป็น Container หลัก (เปรียบเสมือนกล่องหุ้มเนื้อหาทั้งหมด)
        <View style={styles.container}>
            
            {/* แสดงข้อความหัวข้อของหน้าจอ */}
            <Text style={styles.mainTitle}>หน้าแรก</Text>
            
            {/* Button: ปุ่มมาตรฐานของ React Native 
                - title: ข้อความที่จะปรากฏบนปุ่ม
                - onPress: เมื่อกดปุ่ม จะสั่งให้ router นำทางไปยังหน้า '/square' (ไฟล์ square.js)
            */}
            <Button title="ไปหน้า 2" onPress={() => router.navigate('/square')} />
            
        </View>
    )
}

// 4. ส่วนการกำหนดสไตล์ (CSS-in-JS)
const styles = StyleSheet.create({
    container:{
        flex: 1,                 // ให้กินพื้นที่เต็มหน้าจอที่เหลืออยู่
        backgroundColor:"white", // กำหนดพื้นหลังเป็นสีขาว
        justifyContent: "center", // จัดวางเนื้อหาให้อยู่กึ่งกลางแนวตั้ง
        alignItems: "center",     // จัดวางเนื้อหาให้อยู่กึ่งกลางแนวนอน
        gap: 10                   // เว้นระยะห่างระหว่าง Component ลูก (Text กับ Button) 10 หน่วย
    },
    mainTitle:{
        fontSize:20,             // ขนาดตัวอักษร 20
        fontWeight: "600"        // ความหนาของตัวอักษรระดับปานกลาง (Semi-bold)
    }
})