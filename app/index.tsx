import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { useRouter } from "expo-router";
import { StatusBar } from "expo-status-bar"; // ช่วยจัดการแถบสถานะด้านบน

export default function App() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      {/* ปรับแต่งแถบสถานะให้ดูดี */}
      <StatusBar style="dark" />

      <View style={styles.card}>
        <Text style={styles.welcomeText}>ยินดีต้อนรับ</Text>
        <Text style={styles.mainTitle}>หน้าแรกของการคำนวณ</Text>
        
        {/* ใช้ TouchableOpacity แทน Button เพื่อความสวยงาม */}
        <TouchableOpacity 
          style={styles.button} 
          onPress={() => router.navigate('/square')}
          activeOpacity={0.7}
        >
          <Text style={styles.buttonText}>ไปหน้าคำนวณพื้นที่สี่เหลี่ยม</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f5f7", // สีเทาอ่อนแบบ Apple Style
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  card: {
    backgroundColor: "white",
    padding: 30,
    borderRadius: 20,
    width: "100%",
    alignItems: "center",
    // ใส่เงา (Shadow) สำหรับ iOS
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    // ใส่เงาสำหรับ Android
    elevation: 5,
  },
  welcomeText: {
    fontSize: 14,
    color: "#8e8e93",
    marginBottom: 5,
    textTransform: "uppercase",
    letterSpacing: 1,
  },
  mainTitle: {
    fontSize: 28,
    fontWeight: "700",
    color: "#1c1c1e",
    marginBottom: 30,
  },
  button: {
    backgroundColor: "#007AFF", // สีน้ำเงิน iOS
    paddingVertical: 14,
    paddingHorizontal: 32,
    borderRadius: 12,
    width: "100%",
    alignItems: "center",
  },
  buttonText: {
    color: "white",
    fontSize: 16,
    fontWeight: "600",
  },
});