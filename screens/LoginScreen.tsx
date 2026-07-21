import { Button, StyleSheet, Text, TextInput, View } from 'react-native'
import React, { useState } from 'react'
import { estiloGlobal } from '../styles/EstilosGlobal'
import { auth } from '../firebase/config'
import { signInWithEmailAndPassword } from 'firebase/auth'

export default function LoginScreen({ navigation }: any) {

    const [correo, setcorreo] = useState("")
    const [contrasenia, setcontrasenia] = useState("")


    function login (){
        signInWithEmailAndPassword(auth, correo, contrasenia)
            .then((userCredential) => {
                // Signed in 
                const user = userCredential.user;
                console.log(user)
                navigation.navigate('Tab')
                // ...
            })
            .catch((error) => {
                const errorCode = error.code;
                const errorMessage = error.message;
                console.log(errorCode);
            });
        }

    return (
        <View style={estiloGlobal.contenedor}>
            <Text style={estiloGlobal.titulo}>Login</Text>

            <TextInput
                placeholder='Ingresa correo'
                style={estiloGlobal.input}
                onChangeText={setcorreo}
            />

            <TextInput
                placeholder='Ingresa contrasenia'
                style={estiloGlobal.input}
                onChangeText={setcontrasenia}
            />

            <Button title='Login' onPress={login}></Button>
            <Text
                onPress={() => navigation.navigate("Registro")}
            >Registrate aqui</Text>

            <TextInput

            />
        </View>
    )
}

const styles = StyleSheet.create({})