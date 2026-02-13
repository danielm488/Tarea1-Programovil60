import { View, StyleSheet,Text, TextInput, KeyboardTypeOptions, TouchableOpacity } from "react-native";


type CustomInputProps={
    
    onChange:(undefined)=> void,
    value:string,
    typeInput : 'number' | 'text',
}

export default function CustomImput({onChange,value,typeInput='text'}:CustomInputProps){
    
    const isNumberField= typeInput==="number";
    const keyboarType:KeyboardTypeOptions= typeInput==="number"? "numeric":undefined
    const getError =()=>{
        if (typeInput==="number" && /[^0-9]/.test(value))
            return "campo solo puede tener numeros";
        };
    
    const error= getError();
    return(

        <View style={styles.wrapper}>
            <View style={[styles.inputContainer,error && styles.inputError]}>
                    <TextInput
                    onChangeText={onChange}
                    value={value}
                    keyboardType={keyboarType}
                    />
            </View>
            {error && <Text style={styles.inputError}>{error}</Text>}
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
        }

    })
