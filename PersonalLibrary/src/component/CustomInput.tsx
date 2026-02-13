import React, { useState } from "react";
import { View, StyleSheet,Text, TextInput, KeyboardTypeOptions, TouchableOpacity } from "react-native";
import {Ionicons} from "@expo/vector-icons";


type CustomInputProps={
    
    onChange?:(undefined)=> void,
    value?:string,
    typeInput: 'number' | 'text'|'3',
}

export default function CustomImput({onChange,value,typeInput='text'}:CustomInputProps){
    
    const isNumberField= typeInput==="number";
    const keyboarType:KeyboardTypeOptions= typeInput==="number"? "numeric":undefined
    const [estado,SetEstado]= useState<boolean>(false);
    const getError =()=>{
        if (typeInput==="number" && /[^0-9]/.test(value))
            return "campo solo puede tener numeros";
        };
    const getMessage=()=>{
        if(typeInput==="3"&& estado)
            return "Detalle del Usario -_-" 
        if(typeInput==="3"&& !estado) 
            return "estado Ocultos" 
    }
    
    const error= getError();
    return(

        <View style={styles.wrapper}>
            <View style={[typeInput!="3"&&styles.inputContainer,typeInput!="3"&&error && styles.inputError]}>
                    <TextInput
                    onChangeText={onChange}
                    value={value}
                    keyboardType={keyboarType}
                    />
            </View>
            {typeInput!="3"&&error && <Text style={styles.inputError}>{error}</Text>}
            
            {typeInput==="3"&&<TouchableOpacity
                        onPress={
                            ()=>{SetEstado(!estado)}
                        }>
                         <Ionicons name={estado?'eye-off':'eye'} size={20}/>
                    </TouchableOpacity>}
                    <Text style={styles.Message}>{getMessage()}</Text>
        </View>
    );  

}

const styles= StyleSheet.create({
        wrapper:{
            marginTop:10,
            marginBottom:10,
            width:"100%",
            paddingHorizontal:20,
            backgroundColor:"transparent",

        },
        inputContainer:{
            flexDirection:"row",
            alignItems:"center",
            justifyContent:"space-between",  
            
            borderWidth:1,
            borderColor:"#000",
            borderRadius:6,
            paddingHorizontal:13,
        },
        input:{
            paddingHorizontal:10,
            width: "80%",
        },
        inputError:{
            borderColor:"red",
            color:"red",
        },
        Message:{
            color:"black",
        },
    })
