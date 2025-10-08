import {GestureResponderEvent, Text, StyleSheet, TouchableOpacity} from "react-native";
import React, {} from "react";
import {RelativePathString} from "expo-router";

interface ButtonProp{
    onPress?: (event: GestureResponderEvent) => void;
    text?:string,
    hrefLink?:RelativePathString,
    disabled?:boolean

    colorButton?: string,
    colorText?: string,

    sizeHeightButton?:number,
    sizeWidthButton?:number,
    fontSizeText?:number
}

const Button = (
    {   text,
        sizeWidthButton = 200,
        sizeHeightButton = 57,
        colorButton = "#48465eff",
        fontSizeText = 20,
        colorText = "#89c8e2ff",
        onPress,
        disabled = false }: ButtonProp,
        
) => {
    return(
            <TouchableOpacity style = {[styles.button,{width:sizeWidthButton,height:sizeHeightButton,backgroundColor:disabled?"#15141cff" : colorButton}]} onPress={disabled? undefined :onPress}>
                        <Text style = {{fontSize:fontSizeText,color:colorText}}>
                            {text}
                        </Text>
            </TouchableOpacity>
    );
}
const styles = StyleSheet.create({
    button:{
        alignItems: "center",
        justifyContent: "center",
        borderRadius: 10,
    },
});

export default Button;