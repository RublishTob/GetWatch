import { View, StyleSheet, Image } from "react-native";
import Button from './button';
import {RelativePathString, useRouter } from "expo-router";

const Home = () => {
  const router = useRouter();
  return (
    <View style={styles.container}>
      <View style={styles.menu}>
        <Image 
        style={styles.logo} 
        source={require('../assets/images/LogoV.png')}
        resizeMode="center"
        />
        <Button text="Новый клиент" onPress={() => router.push("/newClient")} colorButton="#116a86ff"/>
        <Button text="Список клиентов" onPress={() => router.push("/allClients")}/>
        <Button text="Test" onPress={() => router.push("/clientEdit" as RelativePathString)}/>
        <Button text="Выход" onPress={() => router.push("/newClient")}/>
      </View>
    </View>
  );
}
const styles = StyleSheet.create({
  container:{
    height:"100%",
    alignItems:'center',
    justifyContent: "center",
    backgroundColor:"#16171D"
  },
  menu:{
    height:500,
    alignItems:"center",
    justifyContent: "center",
    rowGap:"20",
    flexWrap:"wrap"
  },
  logo:{
    height:100,
    width:100
  }
});
export default Home;