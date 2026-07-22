import { Alert, Button, StyleSheet, Text, TextInput, View } from 'react-native'
import React, { useState } from 'react'
import { estiloGlobal } from '../styles/EstilosGlobal'
import { createUserWithEmailAndPassword } from 'firebase/auth'
import { auth, db } from '../firebase/config'
import { ref, set } from 'firebase/database'

export default function RegistroScreen({ navigation }: any) {

    const [correo, setcorreo] = useState("")
    const [contrasenia, setcontrasenia] = useState("")
    const [edad, setedad] = useState(0)
    const [nick, setnick] = useState("")

    function registro() {
        createUserWithEmailAndPassword(auth, correo, contrasenia)
            .then((userCredential) => {
                const user = userCredential.user;
                guardarUsuario(user.uid);
                
                Alert.alert("Éxito", "Usuario registrado ", [
                    { text: "OK", onPress: () => navigation.navigate("Login") }
                ]);
            })
            .catch((error) => {
                const errorCode = error.code;
                const errorMessage = error.message;
                Alert.alert("Error de Registro", errorMessage);
            });
    }

    function guardarUsuario(uid: string) {
        set(ref(db, 'usuarios/' + uid), {
            correo: correo,
            edad: edad,
            nick: nick
        });
    }

    return (
        <View style={estiloGlobal.contenedor}>
            <Text style={estiloGlobal.titulo}>Registro</Text>

            <TextInput
                placeholder='Ingresa correo'
                style={estiloGlobal.input}
                onChangeText={setcorreo}
                value={correo}
            />

            <TextInput
                placeholder='Ingresar edad'
                style={estiloGlobal.input}
                keyboardType='numeric'
                onChangeText={(texto) => setedad(+texto)}
            />

            <TextInput
                placeholder='Ingresar nick'
                style={estiloGlobal.input}
                onChangeText={setnick}
                value={nick}
            />

            <TextInput
                placeholder='Ingresa contrasenia'
                style={estiloGlobal.input}
                onChangeText={setcontrasenia}
                value={contrasenia}
            />

            <Button title='REGISTRO' onPress={registro} />
        </View>
    )
}

const styles = StyleSheet.create({})