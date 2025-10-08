import { View, StyleSheet, Text, TextInput} from "react-native";
import Button from './button';
import {useState} from "react"
import {useRouter } from "expo-router";
import { useDispatch} from "react-redux";
import { AppDispatch } from "./store/store";
import { addClient } from "./store/listOfClients";

const NewClient = () => {
    const router = useRouter();
    const dispatch = useDispatch<AppDispatch>();
    const [clientName,setClientName] = useState("");

    return (
        <View style = {styles.container}>
            <View style = {styles.containerClient}>
                <View style = {styles.infoClient}>
                    <Text style = {styles.text}>
                        Имя
                    </Text>
                    <View style = {styles.iput}>
                        <TextInput value={clientName} onChangeText={setClientName}/>
                    </View>
                </View>
                <View style = {styles.infoClient}>
                    <Text style = {styles.text}>
                        Номер телефона
                    </Text>
                    <View style = {styles.iput}>
                        <TextInput/>
                    </View>
                </View>
                <View style = {styles.infoClient}>
                    <Text style = {styles.text}>
                        Дата приемки
                    </Text>
                    <View style = {styles.iput}>
                        <TextInput/>
                    </View>
                </View>
                <View style = {styles.infoClient}>
                    <Text style = {styles.text}>
                        Название часов
                    </Text>
                    <View style = {styles.iput}>
                        <TextInput/>
                    </View>
                </View>
            </View>
            <View style = {styles.menu}>
                <Button text="Все клиенты" onPress={() => router.push("/home")} sizeWidthButton={160}/>
                <Button text="Создать" onPress={()=>dispatch(addClient(clientName))} sizeWidthButton={180} colorText="white" colorButton="#116a86ff"/>
            </View>
        </View>
    );
}
const styles = StyleSheet.create({
    container:{
        flex:1,
        backgroundColor:"#2E2D3D",
    },
    menu:{
        flexDirection: "row",
        alignItems:'center',
        justifyContent: "center",
        backgroundColor:"#16171D",
        borderTopWidth:1,
        borderTopColor:"#48465eff",
        height:"20%",
        gap:20
    },
    containerClient:{
        columnGap:5,
        height:"80%",
        backgroundColor:"#16171D",
    },
    text:{
        color:"rgba(125, 189, 216, 0.87)"
    },
    but:{
        color:"rgba(255, 137, 41, 0.87)"
    },
    infoClient:{
        backgroundColor:"#16171D",
        gap:10,
        margin:10
    },
    iput:{
        backgroundColor:"#48465eff",
        height:40,
        borderRadius: 10,
    }
});
export default NewClient;