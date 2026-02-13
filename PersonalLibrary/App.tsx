import { StyleSheet, Text, View } from 'react-native';
import { useState } from 'react';
import CustomInput from "./src/component/CustomInput";
import CustomButton from './src/component/CustomButton';
import CustomImput from './src/component/CustomInput';
import { AnimatableNumericValue } from 'react-native';



export default function App() {

const [nombre,setName] =useState("Nombre");
const [age,setAge] = useState("Edad");
const [valor,SetValor]= useState<number>(0);

const getMessage =()=>{
        if (!/[^0-9]/.test(age))
            return "Hola " + nombre+" tienes "+ age+" años";
        };


 const SumarValor=()=>{
        SetValor(valor+1);
    }


 const restarValor=()=>{
        if(valor>0)
          {SetValor(valor-1);}
    }

  return (
    <View style={styles.container}>
      <View style ={styles.card}>
        <View style ={styles.wrapper}>
          <CustomInput
            onChange={setName}
            value={nombre}
            typeInput={"text"} 
          />
          <CustomInput
            onChange={setAge}
            value={age}
            typeInput={"number"} 
          />
        </View>
      <Text style={styles.Message}>{getMessage()}</Text>

      <View style={styles.wrapper}>
            <CustomButton
              title={"suma"}
              onClick={SumarValor}
            />

            <CustomButton
              title={"resta"}
              onClick={restarValor}
            />
      </View>
      <Text style={styles.Message}>El valor es {valor}</Text>
      <View style={styles.wrapper}>
        <CustomImput
        typeInput='3'
        />

      </View>
    </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  card:{
    alignItems:'center',
    width:"80%",
    height:"80%",
    borderRadius:10,
    backgroundColor:'lightblue'
  },
  wrapper:{
    backgroundColor:'transparent',
        marginTop:40,
        borderRadius:5,
        
        width:"85%",
        height:"20%",
        
        flexDirection:"column",
        alignItems:"center",
        alignContent:"space-around",
  },
  Message:{
    marginTop:5,
    alignItems:"flex-start"

  }
});
