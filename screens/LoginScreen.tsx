import { Alert, Button, StyleSheet, Text, TextInput, View } from 'react-native'
import React, { useState } from 'react'
import { estiloGlobal } from '../styles/EstilosGlobal'
import { auth } from '../firebase/config'
import { sendPasswordResetEmail, signInWithEmailAndPassword } from 'firebase/auth'

export default function LoginScreen({ navigation }: any) {

    const [correo, setcorreo] = useState("")
    const [contrasenia, setcontrasenia] = useState("")


    function login() {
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
                //console.log(errorCode);

                Alert.alert(errorCode, errorMessage)

                if (errorCode == "auth/invalid-email") {
                    Alert.alert("Correo inválido", "Verificar el campo de correo")
                }
                else if (errorCode == "auth/invalid-passworrd") {
                    Alert.alert("Contraseña incorrecta", "Verificar el campo de contraseña")
                }

                else {
                    Alert.alert("Error", "Verificar credenciales")
                }

            });
    }

    function restablecerContrasenia() {
        sendPasswordResetEmail(auth, correo)
            .then(() => {
                // Password reset email sent!
                // ..

                Alert.alert("Mensaje", "Se envió un mensaje a su correo")
            })
            .catch((error) => {
                const errorCode = error.code;

                if (errorCode == "auth/invalid-email") {
                    Alert.alert("Correo inválido", "Verificar el campo de correo");
                }
                else if (errorCode == "auth/invalid-credential" || errorCode == "auth/wrong-password" || errorCode == "auth/user-not-found") {
                    Alert.alert("Error de acceso", "Correo o contraseña incorrectos");
                }
                else {
                    Alert.alert("Error", "Verifica tus credenciales");
                }
            });
    }

    return (
        <View>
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

            <Button title='Olvidaste la constraseña?' onPress={restablecerContrasenia} />

            <TextInput

            />
        </View>
    )
}

const styles = StyleSheet.create({})