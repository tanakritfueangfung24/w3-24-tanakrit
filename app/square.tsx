import { View, Text, TextInput, TouchableOpacity, StyleSheet } from "react-native";
import { useState } from "react";
import { useRouter } from "expo-router";

export default function Square() {
  const [width, setWidth] = useState("");
  const [length, setLength] = useState("");
  const [area, setArea] = useState(0);
  const router = useRouter();

  const calSquare = () => {
    // แปลงตัวหนังสือเป็นตัวเลขแล้วคูณกัน
    const result = Number(width) * Number(length);
    setArea(result);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>คำนวณพื้นที่สี่เหลี่ยม</Text>

      {/* ส่วนแสดงผล */}
      <View style={styles.resultBox}>
        <Text style={styles.resultText}>พื้นที่คือ: {area} ตร.ซม.</Text>
      </View>

      {/* ส่วนช่องกรอก */}
      <TextInput
        style={styles.input}
        placeholder="ความกว้าง (Width)"
        keyboardType="numeric"
        onChangeText={(val) => setWidth(val)}
      />

      <TextInput
        style={styles.input}
        placeholder="ความยาว (Length)"
        keyboardType="numeric"
        onChangeText={(val) => setLength(val)}
      />

      {/* ปุ่มกด */}
      <TouchableOpacity style={styles.button} onPress={calSquare}>
        <Text style={styles.buttonText}>คำนวณเลย</Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={() => router.push('/three')}>
        <Text style={{color: 'blue', marginTop: 20}}>ไปหน้าถัดไป {'>'}</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 40,
    backgroundColor: '#f5f5f5', // สีพื้นเทาอ่อน ดูสะอาด
    alignItems: 'center',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  resultBox: {
    backgroundColor: '#fff',
    width: '100%',
    padding: 20,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#ddd',
    alignItems: 'center',
    marginBottom: 20,
  },
  resultText: {
    fontSize: 20,
    color: '#2ecc71', // สีเขียวให้ดูเป็นผลลัพธ์
    fontWeight: 'bold',
  },
  input: {
    width: '100%',
    height: 50,
    backgroundColor: '#fff',
    borderRadius: 8,
    paddingHorizontal: 15,
    marginBottom: 15,
    borderWidth: 1,
    borderColor: '#ccc',
  },
  button: {
    backgroundColor: '#3498db', // สีฟ้ามาตรฐาน
    width: '100%',
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
  },
  buttonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
});