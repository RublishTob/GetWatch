import { View, StyleSheet, Text, FlatList, TouchableOpacity, StyleProp, ViewStyle} from "react-native";
import Button from './button';
import {useRouter } from "expo-router";
import React, {useState} from "react";
import { useSelector } from "react-redux";
import { RootState} from "./store/store";
import {Client} from "./store/clientSlice"
       
const AllClients = () => {
    const [highlightId, setHilightId] = useState<number | null>(null);
    const{ clients } = useSelector((state:RootState) => state.listOfclients);

    const handlePress = (id: number) => {
    setHilightId((prev) => (prev === id ? null : id)); // toggle
  };
    const ClientView = ({ item }: { item: Client }) => {
        const isSelected = item.id === highlightId;
        return (
            <View>
                <TouchableOpacity onPress={() => handlePress(item.id)} style={[styles.infoClient, isSelected && styles.selectedInfoClient]}>
                    <View>
                        <Text style={[styles.text, isSelected && styles.selectedText]}>{item.name}</Text>
                    </View>
                    {isSelected && (
                        <View style ={{alignItems:"center", justifyContent:"center", width:"70%"}}>
                            <Button text="открыть" colorButton="#116a86ff" sizeWidthButton={80} sizeHeightButton={30} colorText="white" fontSizeText={14}/>
                        </View>
                    )}
                </TouchableOpacity>
            </View>
        );
    }
    return (
            <View style={styles.containerClient}>
                <FlatList
                    data={clients}
                    renderItem={ClientView}
                    keyExtractor={(item) => item.id.toString()}
                />
                <MenuClients style ={styles.menu} />
            </View>
    );
}
const MenuClients = ({style}:{style:StyleProp<ViewStyle>}) => {
    const router = useRouter();
    return (
        <View style={style}>
            <Button text="Все клиенты" onPress={() => router.push("/allClients")} sizeWidthButton={180} />
            <Button text="Создать" onPress={() => router.push("/newClient")} sizeWidthButton={180} colorText="white" colorButton="#116a86ff"/>
        </View>
    );
};
const styles = StyleSheet.create({
    menu:{
        flexDirection: "row",
        alignItems:'center',
        justifyContent: "center",
        backgroundColor:"#16171D",
        borderTopWidth:1,
        borderTopColor:"#48465eff",
        height:"15%",
        gap:10
    },
    containerClient:{
        flex:1,
        columnGap:5,
        height:"80%",
        backgroundColor:"#16171D",
    },
    name:{
        color:"rgba(125, 189, 216, 0.87)",
        fontSize:22,
        marginLeft:10
    },
    text:{
        color:"rgba(125, 189, 216, 0.87)",
        fontSize:14,
        marginLeft:10
    },
    selectedText:{
        color:"rgba(170, 226, 249, 0.87)",
        fontSize:16,
    },
    infoClient:{
        backgroundColor:"#16171D",
        gap:10,
        margin:10,
        borderBottomWidth:1,
        borderBottomColor:"#48465eff",
        flexDirection:"row"
    },
    selectedInfoClient:{
        backgroundColor:"#4c5271ff",
    },
    iput:{
        backgroundColor:"#48465eff",
        height:40,
        borderRadius: 10,
    },
    item:{
        backgroundColor:"#48465eff",
        height:40,
        borderRadius: 10,
    }
});
export default AllClients;