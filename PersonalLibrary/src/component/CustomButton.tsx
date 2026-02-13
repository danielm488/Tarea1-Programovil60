import { View,Text, TouchableOpacity, StyleSheet } from "react-native";

const styles= StyleSheet.create({});

interface CustomButtonProps{

    title: string;
    onClick:()=>void;
    variant?: 'primary'|'secondary'
}

export default function CustomButton({title,onClick,variant}:CustomButtonProps){

    const styles= getStyles(variant);
    return(

        
        <TouchableOpacity onPress= {onClick} style= {styles.container}>
            <Text style={styles.text}>
                {title}
            </Text>
        </TouchableOpacity>
    )

}

const getStyles = (variant:'primary'|'secondary')=>
    StyleSheet.create({
        container:{
            paddingVertical:15,
            alignItems:'center',
            width:"80%",
            marginTop:12,

            backgroundColor:
                variant==="primary"?"#0af340":
                variant==="secondary"?"#2600e6":"transparent",
            borderRadius:15,
            borderWidth:1,
            borderColor: "#ffffff",  
        },
        text:{
            color: 
                variant==="primary"?"#ffffff":
                variant==="secondary"?"#eaff00":"black",
            fontSize:18,
            fontWeight:"500"
        }

    })



