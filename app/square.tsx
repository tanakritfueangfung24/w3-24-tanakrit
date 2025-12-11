import { View, Text, Button, StyleSheet, TextInput } from "react-native";
import { useState } from "react";

export default function Square(){
    // พท.สี่เหลี่ยม = กว้าง * ยาว
    // output = input * input
    //    50  =  5 * 10
    const [width, setWidth] = useState(0) // width = 20, setWidth(20)
    const [length, setLength] = useState(0)
    const [area, setArea] = useState(0)
    
    return(
        <View style={styles.container}>
            <Text style={styles.mainTitle}>คำนวณพื้นที่สี่เหลี่ยม</Text>
            {/* <Button title="กลับหน้าแรก" /> */}

            <TextInput 
                style={styles.textInput} 
                placeholder="กรอกความกว้าง"
                value={width.toString()}
                onChangeText={(w) => setWidth(Number(w))}
            />
            <TextInput style={styles.textInput} placeholder="กรอกความยาว" />

            <button title="คำนวณ" />
        </View>
    )
}

const styles = StyleSheet.create({
    container:{
        flex: 1,
        backgroundColor:"white",
        justifyContent: "center",
        alignItems: "center"
    },
    mainTitle:{
        fontSize:20,
        fontWeight: "700"
    },
    textInput:{
        borderWidth: 1,
        width: "80%",
        borderColor:"green"
    }
})