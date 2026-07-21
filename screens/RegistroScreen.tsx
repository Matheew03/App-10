import { Button, StyleSheet, Text, TextInput, View } from 'react-native'
import React, { useState } from 'react'
import { estiloGlobal } from '../styles/EstilosGlobal'

export default function LoginScreen() {

    const [correo, setcorreo] = useState("")
    const [contrasenia, setcontrasenia] = useState ("")
    const [edad, setedad] = useState (0)
    const [nick, setnick] = useState ("")

    return (
        <View>
            <Text>RegistroScreen</Text>

            <TextInput
            placeholder = 'Ingresa correo'
            style = {estiloGlobal.input}
            onChangeText={setcorreo}
            />

            <TextInput
            placeholder='Ingresar edad'
            style= {estiloGlobal.input}
            onChangeText={(texto) => setedad( + texto)}
            />

            <TextInput
            placeholder='Ingresar nick'
            style= {estiloGlobal.input}
            onChangeText={setnick}
            />

            <TextInput
            placeholder = 'Ingresa contrasenia'
            style = {estiloGlobal.input}
            onChangeText={setcontrasenia}
            />

            <Button title = 'REGISTRO' color={'green'}></Button>


            <TextInput
            
            />
        </View>
    )
}

const styles = StyleSheet.create({})